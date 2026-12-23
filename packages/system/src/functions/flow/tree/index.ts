import type { NodeFlow, TreeFlow } from "../../../types/flow/loose";
import type { Position } from "../../../types/session/position";

import * as list from "./list";
import * as condition from "./condition";
import * as choose from "./choose";
import * as jump from "./jump";
import * as loop from "./loop";
import * as subflow from "./subflow";

export function is(flow: NodeFlow): flow is TreeFlow {
  return (
    list.is(flow) ||
    condition.is(flow) ||
    choose.is(flow) ||
    jump.is(flow) ||
    loop.is(flow) ||
    subflow.is(flow)
  );
}

export function first(
  flow: TreeFlow,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position | null {
  if (list.is(flow)) {
    return list.first(flow);
  }
  if (condition.is(flow)) {
    return condition.first(flow, values, params);
  }
  if (choose.is(flow)) {
    return choose.first(flow, values, params);
  }
  if (jump.is(flow)) {
    return jump.first();
  }
  if (loop.is(flow)) {
    return loop.first(flow, values, params);
  }
  if (subflow.is(flow)) {
    return subflow.first();
  }
  return unreachable("first", flow);
}

export function next(
  flow: TreeFlow,
  position: Position,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position | null {
  if (list.is(flow)) {
    return list.next(flow, position);
  }
  if (condition.is(flow)) {
    return condition.next(flow, position);
  }
  if (choose.is(flow)) {
    return choose.next(flow, position);
  }
  if (jump.is(flow)) {
    return jump.next();
  }
  if (loop.is(flow)) {
    return loop.next(flow, position, values, params);
  }
  if (subflow.is(flow)) {
    return subflow.next();
  }
  return unreachable("next", flow);
}

export function target(flow: TreeFlow, id: string): Position[] | null {
  if (list.is(flow)) {
    return list.target(flow, id);
  }
  if (condition.is(flow)) {
    return condition.target(flow, id);
  }
  if (choose.is(flow)) {
    return choose.target(flow, id);
  }
  if (jump.is(flow)) {
    return jump.target(flow, id);
  }
  if (loop.is(flow)) {
    return loop.target(flow, id);
  }
  if (subflow.is(flow)) {
    return subflow.target(flow, id);
  }
  return unreachable("target", flow);
}

export function at(flow: TreeFlow, position: Position): NodeFlow {
  if (list.is(flow)) {
    return list.at(flow, position);
  }
  if (condition.is(flow)) {
    return condition.at(flow, position);
  }
  if (choose.is(flow)) {
    return choose.at(flow, position);
  }
  if (jump.is(flow)) {
    return jump.at(flow);
  }
  if (loop.is(flow)) {
    return loop.at(flow, position);
  }
  if (subflow.is(flow)) {
    return subflow.at(flow);
  }
  return unreachable("at", flow);
}

export function find(flow: TreeFlow, path: Position[]): NodeFlow {
  let node: NodeFlow = flow;
  for (const position of path) {
    const tree = node as TreeFlow;
    node = at(tree, position);
  }
  return node;
}

function unreachable(fn: string, flow: never): never {
  throw new Error(`${fn}(): invalid tree flow`);
}
