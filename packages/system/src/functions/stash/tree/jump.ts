import type {
  NodeStash,
  TreeStash,
  JumpStash,
} from "../../../types/session/stash";

export function create(): TreeStash {
  return { type: "jump", at: undefined };
}

export function copy(stash: JumpStash): TreeStash {
  return { ...stash };
}

export function getNode(stash: JumpStash): NodeStash | null {
  if (stash.at) {
    return stash.at;
  }
  return null;
}

export function setNode(stash: JumpStash, node: NodeStash): void {
  stash.at = node;
}
