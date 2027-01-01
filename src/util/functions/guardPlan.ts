import ts from "typescript";

/**
 * How deep types may nest in a guard. Only a generic type that refers to itself with other type arguments
 * (`interface Box<T> { inner: Box<T[]> }`) gets there: each level is a new type, without end.
 */
export const MAX_GUARD_DEPTH = 200;

/**
 * The guard size from which shared types are hoisted without `guardGenerationDedupLimit`.
 * Smaller guards are emitted as they always were.
 */
export const AUTO_DEDUP_SIZE = 4096;

/** The largest guard that is generated where nothing can be hoisted. */
export const MAX_GUARD_SIZE = 500_000;

/** The smallest shared guard that is worth a local. */
const MIN_HOIST_SIZE = 32;

/** Keeps the hoisted locals well below Luau's limit of 200 locals per function. */
const MAX_HOISTED = 100;
const MAX_SIZE = 2 ** 40;

/**
 * What one type's guard takes. A type that is used again is counted from its first use, so measuring is linear even
 * when writing the guard out isn't.
 */
export interface GuardMeasure {
	type: ts.Type | undefined;
	/** The size without the measured types inside. */
	own: number;
	/** The size with the types inside written out at every use. */
	size: number;
	uses: number;
	children: GuardMeasure[];
	done: boolean;
}

function createMeasure(type: ts.Type | undefined, own: number): GuardMeasure {
	return { type, own, size: 0, uses: 0, children: [], done: false };
}

function finish(measure: GuardMeasure) {
	measure.size = measure.own;
	for (const child of measure.children) {
		measure.size = Math.min(measure.size + child.size, MAX_SIZE);
	}
	measure.done = true;
}

/** Measures a guard before it is generated. Generating with a plan visits each type once. */
export class GuardPlan {
	public readonly measures = new Map<ts.Type, GuardMeasure>();

	/** Set when a type came up again: then the result of measuring isn't the guard. */
	public reused = false;

	/** The measured types, the ones inside others first. */
	private readonly order = new Array<GuardMeasure>();

	/** The types being measured; the first entry is the whole guard. */
	private readonly stack = [createMeasure(undefined, 0)];

	public get depth() {
		return this.stack.length;
	}

	public add(size: number) {
		this.stack[this.stack.length - 1].own += size;
	}

	public enter(type: ts.Type) {
		const measure = createMeasure(type, 1);
		this.measures.set(type, measure);
		this.use(measure);
		this.stack.push(measure);
		return measure;
	}

	public use(measure: GuardMeasure) {
		measure.uses++;
		this.stack[this.stack.length - 1].children.push(measure);
	}

	public leave(measure: GuardMeasure) {
		this.stack.pop();
		finish(measure);
		this.order.push(measure);
	}

	/** The size of the whole guard. */
	public size() {
		finish(this.stack[0]);
		return this.stack[0].size;
	}

	/**
	 * Picks the types to hoist into a local: used more than once, and not small. Each type is then written out once,
	 * except the small ones.
	 */
	public hoisted() {
		for (let minSize = MIN_HOIST_SIZE; ; minSize *= 2) {
			const result = new Set<ts.Type>();
			const sizes = new Map<GuardMeasure, number>();
			for (const measure of this.order) {
				let size = measure.own;
				for (const child of measure.children) {
					size = Math.min(size + sizes.get(child)!, MAX_SIZE);
				}
				if (measure.uses > 1 && size >= minSize) {
					result.add(measure.type!);
					size = 1;
				}
				sizes.set(measure, size);
			}
			if (result.size <= MAX_HOISTED) {
				return result;
			}
		}
	}
}
