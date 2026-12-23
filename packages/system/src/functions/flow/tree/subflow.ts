import type { NodeFlow, SubflowFlow } from "../../../types/flow/loose";
import type { Position } from "../../../types/session/position";

import * as tree from "./index";

export function is(flow: NodeFlow): flow is SubflowFlow {
  return "subflow" in flow;
}

export function first(): Position | null {
  return { type: "subflow" };
}

export function next(): Position | null {
  return null;
}

export function target(flow: SubflowFlow, id: string): Position[] | null {
  const path = tree.target(flow.subflow, id);
  if (path) {
    return [{ type: "subflow" }, ...path];
  }
  return null;
}

export function at(flow: SubflowFlow): NodeFlow {
  return flow.subflow;
}
