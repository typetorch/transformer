// Port of src/util/functions/guardPlan.ts.

package transformer

import ts "github.com/microsoft/typescript-go/pkg/goblox"

const (
	// maxGuardDepth is how deep types may nest in a guard. Only a generic type that refers to itself with other type
	// arguments (`interface Box<T> { inner: Box<T[]> }`) gets there: each level is a new type, without end.
	maxGuardDepth = 200
	// autoDedupSize is the guard size from which shared types are hoisted without guardGenerationDedupLimit.
	// Smaller guards are emitted as they always were.
	autoDedupSize = 4096
	// maxGuardSize is the largest guard that is generated where nothing can be hoisted.
	maxGuardSize = 500_000
	// minHoistSize is the smallest shared guard that is worth a local.
	minHoistSize = 32
	// maxHoisted keeps the hoisted locals well below Luau's limit of 200 locals per function.
	maxHoisted = 100
	maxSize    = 1 << 40
)

// guardMeasure is what one type's guard takes. A type that is used again is counted from its first use, so measuring
// is linear even when writing the guard out isn't.
type guardMeasure struct {
	t *ts.Type
	// own is the size without the measured types inside, size with them written out at every use.
	own, size int
	uses      int
	children  []*guardMeasure
	done      bool
}

// guardPlan measures a guard before it is generated. Generating with a plan visits each type once.
type guardPlan struct {
	measures map[*ts.Type]*guardMeasure
	// order holds the measured types, the ones inside others first.
	order []*guardMeasure
	// stack holds the types being measured; its first entry is the whole guard.
	stack []*guardMeasure
	// reused is set when a type came up again: then the result of measuring isn't the guard.
	reused bool
}

func newGuardPlan() *guardPlan {
	return &guardPlan{measures: map[*ts.Type]*guardMeasure{}, stack: []*guardMeasure{{}}}
}

func (p *guardPlan) add(size int) {
	p.stack[len(p.stack)-1].own += size
}

func (p *guardPlan) enter(t *ts.Type) *guardMeasure {
	measure := &guardMeasure{t: t, own: 1}
	p.measures[t] = measure
	p.use(measure)
	p.stack = append(p.stack, measure)
	return measure
}

func (p *guardPlan) use(measure *guardMeasure) {
	measure.uses++
	parent := p.stack[len(p.stack)-1]
	parent.children = append(parent.children, measure)
}

func (p *guardPlan) leave(measure *guardMeasure) {
	p.stack = p.stack[:len(p.stack)-1]
	measure.finish()
	p.order = append(p.order, measure)
}

func (m *guardMeasure) finish() {
	m.size = m.own
	for _, child := range m.children {
		m.size = min(m.size+child.size, maxSize)
	}
	m.done = true
}

// size is the size of the whole guard.
func (p *guardPlan) size() int {
	p.stack[0].finish()
	return p.stack[0].size
}

// hoisted picks the types to hoist into a local: used more than once, and not small. Each type is then written out
// once, except the small ones.
func (p *guardPlan) hoisted() map[*ts.Type]bool {
	for minSize := minHoistSize; ; minSize *= 2 {
		result := map[*ts.Type]bool{}
		sizes := map[*guardMeasure]int{}
		for _, measure := range p.order {
			size := measure.own
			for _, child := range measure.children {
				size = min(size+sizes[child], maxSize)
			}
			if measure.uses > 1 && size >= minSize {
				result[measure.t] = true
				size = 1
			}
			sizes[measure] = size
		}
		if len(result) <= maxHoisted {
			return result
		}
	}
}
