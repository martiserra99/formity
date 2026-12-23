import type { NodeFlow, ConditionFlow } from "../../../types/flow/loose";
import type {
  Position,
  ConditionPosition,
} from "../../../types/session/position";

import * as tree from "./index";

export function is(flow: NodeFlow): flow is ConditionFlow {
  return "condition" in flow;
}

export function first(
  flow: ConditionFlow,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position | null {
  let branch: "then" | "else" = "else";
  if (flow.condition.if(values, params)) {
    branch = "then";
  }
  if (flow.condition[branch].length > 0) {
    return { type: "condition", branch, index: 0 };
  }
  return null;
}

export function next(flow: ConditionFlow, position: Position): Position | null {
  const { branch, index } = position as ConditionPosition;
  if (index < flow.condition[branch].length - 1) {
    return { type: "condition", branch, index: index + 1 };
  }
  return null;
}

export function target(flow: ConditionFlow, id: string): Position[] | null {
  for (const branch of ["then", "else"] as const) {
    const list = flow.condition[branch];
    for (let i = 0; i < list.length; i++) {
      const node = list[i]!;
      if (tree.is(node)) {
        const path = tree.target(node, id);
        if (path) {
          return [{ type: "condition", branch, index: i }, ...path];
        }
      }
    }
  }
  return null;
}

export function at(flow: ConditionFlow, position: Position): NodeFlow {
  const { branch, index } = position as ConditionPosition;
  return flow.condition[branch][index]!;
}
