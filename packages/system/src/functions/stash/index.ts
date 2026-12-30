import type { Stash } from "../../types/state/stash";
import type { Position } from "../../types/state/position";

import * as tree from "./tree";

export function get(
  stash: Stash,
  path: Position[],
  name: string,
  keys: PropertyKey[],
  defaultValue: unknown,
): unknown {
  return tree.get(stash, path, name, keys, defaultValue);
}

export function set(
  stash: Stash,
  path: Position[],
  name: string,
  keys: PropertyKey[],
  value: unknown,
): Stash {
  return tree.set(stash, path, name, keys, value) as Stash;
}
