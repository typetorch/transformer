import { t as t } from "@rbxts/t";
import { createNetwork } from "@typetorch/framework";
type Json = string | number | boolean | {
    [key: string]: Json;
};
interface Events {
    json(json: Json): void;
}
export const network = createNetwork<Events, {}>();
