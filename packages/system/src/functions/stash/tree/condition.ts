import type {
  NodeStash,
  TreeStash,
  ConditionStash,
} from "../../../types/session/stash";
import type {
  Position,
  ConditionPosition,
} from "../../../types/session/position";

export function create(): TreeStash {
  return { type: "condition", then: {}, else: {} };
}

export function copy(stash: ConditionStash): TreeStash {
  return {
    ...stash,
    then: { ...stash.then },
    else: { ...stash.else },
  };
}

export function getNode(
  stash: ConditionStash,
  position: Position,
): NodeStash | null {
  const { branch, index } = position as ConditionPosition;
  if (index in stash[branch]) {
    return stash[branch][index]!;
  }
  return null;
}

export function setNode(
  stash: ConditionStash,
  position: Position,
  node: NodeStash,
): void {
  const { branch, index } = position as ConditionPosition;
  stash[branch][index] = node;
}
