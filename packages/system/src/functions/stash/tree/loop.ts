import type {
  NodeStash,
  TreeStash,
  LoopStash,
} from "../../../types/session/stash";
import type { Position, LoopPosition } from "../../../types/session/position";

export function create(): TreeStash {
  return { type: "loop", do: {} };
}

export function copy(stash: LoopStash): TreeStash {
  return { ...stash, do: { ...stash.do } };
}

export function getNode(
  stash: LoopStash,
  position: Position,
): NodeStash | null {
  const { index } = position as LoopPosition;
  if (index in stash.do) {
    return stash.do[index]!;
  }
  return null;
}

export function setNode(
  stash: LoopStash,
  position: Position,
  node: NodeStash,
): void {
  const { index } = position as LoopPosition;
  stash.do[index] = node;
}
