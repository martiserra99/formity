import type {
  NodeStash,
  TreeStash,
  ChooseStash,
} from "../../../types/session/stash";
import type { Position, ChoosePosition } from "../../../types/session/position";

export function create(): TreeStash {
  return { type: "choose", branches: {}, default: {} };
}

export function copy(stash: ChooseStash): TreeStash {
  return {
    ...stash,
    branches: Object.fromEntries(
      Object.entries(stash.branches).map(([key, value]) => [key, { ...value }]),
    ),
    default: { ...stash.default },
  };
}

export function getNode(
  stash: ChooseStash,
  position: Position,
): NodeStash | null {
  const { branch, index } = position as ChoosePosition;
  if (branch >= 0) {
    if (branch in stash.branches) {
      const nodes = stash.branches[branch]!;
      if (index in nodes) {
        return nodes[index]!;
      }
    }
  } else {
    if (index in stash.default) {
      return stash.default[index]!;
    }
  }
  return null;
}

export function setNode(
  stash: ChooseStash,
  position: Position,
  node: NodeStash,
): void {
  const { branch, index } = position as ChoosePosition;
  if (branch >= 0) {
    if (branch in stash.branches) {
      stash.branches[branch]![index] = node;
    } else {
      stash.branches[branch] = { [index]: node };
    }
  } else {
    stash.default[index] = node;
  }
}
