import type { NodeFlow, ListFlow, ChooseFlow } from "../../../types/flow/loose";
import type { Position, ChoosePosition } from "../../../types/session/position";

import * as tree from "./index";

export function is(flow: NodeFlow): flow is ChooseFlow {
  return "choose" in flow;
}

export function first(
  flow: ChooseFlow,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position | null {
  for (let i = 0; i < flow.choose.branches.length; i++) {
    const branch = flow.choose.branches[i]!;
    if (branch.case(values, params)) {
      if (branch.then.length > 0) {
        return { type: "choose", branch: i, index: 0 };
      }
      return null;
    }
  }
  if (flow.choose.default.length > 0) {
    return { type: "choose", branch: -1, index: 0 };
  }
  return null;
}

export function next(flow: ChooseFlow, position: Position): Position | null {
  const { branch, index } = position as ChoosePosition;
  if (index < list(flow, branch).length - 1) {
    return { type: "choose", branch, index: index + 1 };
  }
  return null;
}

export function target(flow: ChooseFlow, id: string): Position[] | null {
  for (let branch = 0; branch < flow.choose.branches.length; branch++) {
    const path = targetIn(flow, branch, id);
    if (path) {
      return path;
    }
  }
  return targetIn(flow, -1, id);
}

function targetIn(
  flow: ChooseFlow,
  branch: number,
  id: string,
): Position[] | null {
  const nodes = list(flow, branch);
  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i]!;
    if (tree.is(node)) {
      const path = tree.target(node, id);
      if (path) {
        return [{ type: "choose", branch, index: i }, ...path];
      }
    }
  }
  return null;
}

export function at(flow: ChooseFlow, position: Position): NodeFlow {
  const { branch, index } = position as ChoosePosition;
  return list(flow, branch)[index]!;
}

function list(flow: ChooseFlow, branch: number): ListFlow {
  if (branch >= 0) {
    return flow.choose.branches[branch]!.then;
  }
  return flow.choose.default;
}
