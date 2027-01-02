// Each `Box` inside is another type, without end.
import { t as t } from "@rbxts/t";
import { createNetwork } from "@typetorch/framework";
interface Box<T> {
    value: T;
    list: Box<T[]>;
    pair: Box<[
        T
    ]>;
}
interface Events {
    box(box: Box<number>): void;
}
export const network = createNetwork<Events, {}>();
