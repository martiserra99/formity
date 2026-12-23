import type { Flow, TreeFlow } from "../../types/flow/loose";
import type { Position } from "../../types/session/position";

import * as tree from "../flow/tree";

export function firstLeaf(
  flow: Flow,
  path: Position[],
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position[] | null {
  const nodeFlow = tree.find(flow, path);
  if (tree.is(nodeFlow)) {
    const position = tree.first(nodeFlow, values, params);
    if (position) {
      const nodePath = [...path, position];
      const leafPath = firstLeaf(flow, nodePath, values, params);
      if (leafPath) {
        return leafPath;
      }
      return nextLeaf(flow, nodePath, values, params);
    }
    return null;
  }
  return path;
}

export function nextLeaf(
  flow: Flow,
  path: Position[],
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position[] | null {
  const nodePath = nextNode(flow, path, values, params);
  if (nodePath) {
    const leafPath = firstLeaf(flow, nodePath, values, params);
    if (leafPath) {
      return leafPath;
    }
    return nextLeaf(flow, nodePath, values, params);
  }
  return null;
}

function nextNode(
  flow: Flow,
  path: Position[],
  values: Record<string, unknown>,
  params: Record<string, unknown>,
): Position[] | null {
  const treePath = path.slice(0, -1);
  const treeFlow = tree.find(flow, treePath) as TreeFlow;
  const position = tree.next(treeFlow, path[path.length - 1]!, values, params);
  if (position) {
    return [...treePath, position];
  }
  return null;
}
