import type { NodeFlow, JumpFlow } from "../../../types/flow/loose";
import type { Position } from "../../../types/session/position";

import * as tree from "./index";

export function is(flow: NodeFlow): flow is JumpFlow {
  return "jump" in flow;
}

export function first(): Position | null {
  return { type: "jump" };
}

export function next(): Position | null {
  return null;
}

export function target(flow: JumpFlow, id: string): Position[] | null {
  if (flow.jump.id === id) {
    return [{ type: "jump" }];
  }
  const node = flow.jump.at;
  if (tree.is(node)) {
    const path = tree.target(node, id);
    if (path) {
      return [{ type: "jump" }, ...path];
    }
  }
  return null;
}

export function at(flow: JumpFlow): NodeFlow {
  return flow.jump.at;
}
