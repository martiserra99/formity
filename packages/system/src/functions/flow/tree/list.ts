import type { NodeFlow, ListFlow } from "../../../types/flow/loose";
import type { Position, ListPosition } from "../../../types/session/position";

import * as tree from "./index";

export function is(flow: NodeFlow): flow is ListFlow {
  return Array.isArray(flow);
}

export function first(flow: ListFlow): Position | null {
  if (flow.length > 0) {
    return { type: "list", index: 0 };
  }
  return null;
}

export function next(flow: ListFlow, position: Position): Position | null {
  const { index } = position as ListPosition;
  if (index < flow.length - 1) {
    return { type: "list", index: index + 1 };
  }
  return null;
}

export function target(flow: ListFlow, id: string): Position[] | null {
  for (let i = 0; i < flow.length; i++) {
    const node = flow[i]!;
    if (tree.is(node)) {
      const path = tree.target(node, id);
      if (path) {
        return [{ type: "list", index: i }, ...path];
      }
    }
  }
  return null;
}

export function at(flow: ListFlow, position: Position): NodeFlow {
  const { index } = position as ListPosition;
  return flow[index]!;
}
