import type {
  NodeStash,
  TreeStash,
  ListStash,
} from "../../../types/session/stash";
import type { Position, ListPosition } from "../../../types/session/position";

export function create(): TreeStash {
  return { type: "list", list: {} };
}

export function copy(stash: ListStash): TreeStash {
  return { ...stash, list: { ...stash.list } };
}

export function getNode(
  stash: ListStash,
  position: Position,
): NodeStash | null {
  const { index } = position as ListPosition;
  if (index in stash.list) {
    return stash.list[index]!;
  }
  return null;
}

export function setNode(
  stash: ListStash,
  position: Position,
  node: NodeStash,
): void {
  const { index } = position as ListPosition;
  stash.list[index] = node;
}
