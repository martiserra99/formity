import type { Flow } from "../../types/flow/loose";
import type { Position } from "../../types/session/position";

import * as within from "./within";
import * as tree from "../flow/tree";

export function firstLeaf(
  flow: Flow,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position[] | null {
  return within.firstLeaf(flow, [], values, params);
}

export function nextLeaf(
  flow: Flow,
  path: Position[],
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position[] | null {
  const leafPath = within.nextLeaf(flow, path, values, params);
  if (leafPath) {
    return leafPath;
  }
  const treePath = parentTree(path);
  if (treePath) {
    return nextLeaf(flow, treePath, values, params);
  }
  return null;
}

export function targetLeaf(
  flow: Flow,
  id: string,
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position[] | null {
  const nodePath = tree.target(flow, id);
  if (nodePath) {
    const leafPath = within.firstLeaf(flow, nodePath, values, params);
    if (leafPath) {
      return leafPath;
    }
    return nextLeaf(flow, nodePath, values, params);
  }
  throw new Error(`targetLeaf(): no jump with id "${id}"`);
}

function parentTree(path: Position[]): Position[] | null {
  if (path.length > 1) {
    return path.slice(0, -1);
  }
  return null;
}
