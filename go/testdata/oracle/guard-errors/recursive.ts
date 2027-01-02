// No guard can be generated for a type that refers to itself: an error that names it, not a stack overflow.
import { t as t } from "@rbxts/t";
import { createNetwork } from "@typetorch/framework";
interface Tree {
    value: number;
    children: Tree[];
}
interface Events {
    tree(tree: Tree): void;
}
export const network = createNetwork<Events, {}>();
