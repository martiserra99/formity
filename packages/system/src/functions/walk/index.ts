import type { Flow } from "../../types/flow/loose";
import type { Position } from "../../types/session/position";
import type { Frame } from "../../types/session/frame";

import * as move from "./move";
import * as tree from "../flow/tree";
import * as variables from "../flow/leaf/variables";

export function firstWalk(
  flow: Flow,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Frame | null {
  const leafPath = move.firstLeaf(flow, values, params);
  if (leafPath) {
    return walkFrom(flow, leafPath, values, params);
  }
  return null;
}

export function nextWalk(
  flow: Flow,
  path: Position[],
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Frame | null {
  const leafPath = move.nextLeaf(flow, path, values, params);
  if (leafPath) {
    return walkFrom(flow, leafPath, values, params);
  }
  return null;
}

export function targetWalk(
  flow: Flow,
  id: string,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Frame | null {
  const leafPath = move.targetLeaf(flow, id, values, params);
  if (leafPath) {
    return walkFrom(flow, leafPath, values, params);
  }
  return null;
}

function walkFrom(
  flow: Flow,
  path: Position[],
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Frame | null {
  const leafFlow = tree.find(flow, path);
  if (variables.is(leafFlow)) {
    const variablesValues = leafFlow.variables(values, params);
    return nextWalk(flow, path, { ...values, ...variablesValues }, params);
  }
  return { path, values };
}
