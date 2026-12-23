import type { NodeFlow, LoopFlow } from "../../../types/flow/loose";
import type { Position, LoopPosition } from "../../../types/session/position";

import * as tree from "./index";

export function is(flow: NodeFlow): flow is LoopFlow {
  return "loop" in flow;
}

export function first(
  flow: LoopFlow,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position | null {
  if (flow.loop.while(values, params)) {
    if (flow.loop.do.length > 0) {
      return { type: "loop", index: 0 };
    }
  }
  return null;
}

export function next(
  flow: LoopFlow,
  position: Position,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position | null {
  const { index } = position as LoopPosition;
  if (index < flow.loop.do.length - 1) {
    return { type: "loop", index: index + 1 };
  }
  if (flow.loop.while(values, params)) {
    return { type: "loop", index: 0 };
  }
  return null;
}

export function target(flow: LoopFlow, id: string): Position[] | null {
  for (let i = 0; i < flow.loop.do.length; i++) {
    const node = flow.loop.do[i]!;
    if (tree.is(node)) {
      const path = tree.target(node, id);
      if (path) {
        return [{ type: "loop", index: i }, ...path];
      }
    }
  }
  return null;
}

export function at(flow: LoopFlow, position: Position): NodeFlow {
  const { index } = position as LoopPosition;
  return flow.loop.do[index]!;
}
