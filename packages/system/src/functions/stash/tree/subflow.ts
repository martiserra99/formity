import type {
  NodeStash,
  TreeStash,
  SubflowStash,
} from "../../../types/session/stash";

export function create(): TreeStash {
  return { type: "subflow", subflow: undefined };
}

export function copy(stash: SubflowStash): TreeStash {
  return { ...stash };
}

export function getNode(stash: SubflowStash): NodeStash | null {
  if (stash.subflow) {
    return stash.subflow;
  }
  return null;
}

export function setNode(stash: SubflowStash, node: NodeStash): void {
  stash.subflow = node;
}
