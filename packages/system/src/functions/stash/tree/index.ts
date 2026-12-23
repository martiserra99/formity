import type {
  NodeStash,
  TreeStash,
  FormStash,
} from "../../../types/session/stash";
import type { Position } from "../../../types/session/position";

import * as list from "./list";
import * as condition from "./condition";
import * as choose from "./choose";
import * as jump from "./jump";
import * as loop from "./loop";
import * as subflow from "./subflow";
import * as form from "../form";

export function get(
  stash: TreeStash,
  path: Position[],
  name: string,
  keys: PropertyKey[],
  defaultValue: unknown,
): unknown {
  let current: NodeStash = stash;
  for (const position of path) {
    const treeStash = current as TreeStash;
    const next = getNode(treeStash, position);
    if (next) {
      current = next;
    } else {
      return defaultValue;
    }
  }
  const formStash = current as FormStash;
  return form.get(formStash, name, keys, defaultValue);
}

export function set(
  stash: TreeStash,
  path: Position[],
  name: string,
  keys: PropertyKey[],
  value: unknown,
): TreeStash {
  const updated = copy(stash);
  let current = updated;
  for (let i = 0; i < path.length - 1; i++) {
    const node = getNode(current, path[i]!);
    let next: TreeStash;
    if (node) {
      const treeStash = node as TreeStash;
      next = copy(treeStash);
    } else {
      next = create(path[i + 1]!);
    }
    setNode(current, path[i]!, next);
    current = next;
  }
  const position = path[path.length - 1]!;
  const node = getNode(current, position);
  let formStash: FormStash = {};
  if (node) {
    formStash = node as FormStash;
  }
  setNode(current, position, form.set(formStash, name, keys, value));
  return updated;
}

function create(position: Position): TreeStash {
  switch (position.type) {
    case "list": {
      return list.create();
    }
    case "condition": {
      return condition.create();
    }
    case "choose": {
      return choose.create();
    }
    case "jump": {
      return jump.create();
    }
    case "loop": {
      return loop.create();
    }
    case "subflow": {
      return subflow.create();
    }
  }
}

function copy(stash: TreeStash): TreeStash {
  switch (stash.type) {
    case "list": {
      return list.copy(stash);
    }
    case "condition": {
      return condition.copy(stash);
    }
    case "choose": {
      return choose.copy(stash);
    }
    case "jump": {
      return jump.copy(stash);
    }
    case "loop": {
      return loop.copy(stash);
    }
    case "subflow": {
      return subflow.copy(stash);
    }
  }
}

function getNode(stash: TreeStash, position: Position): NodeStash | null {
  switch (stash.type) {
    case "list": {
      return list.getNode(stash, position);
    }
    case "condition": {
      return condition.getNode(stash, position);
    }
    case "choose": {
      return choose.getNode(stash, position);
    }
    case "jump": {
      return jump.getNode(stash);
    }
    case "loop": {
      return loop.getNode(stash, position);
    }
    case "subflow": {
      return subflow.getNode(stash);
    }
  }
}

function setNode(stash: TreeStash, position: Position, node: NodeStash): void {
  switch (stash.type) {
    case "list": {
      return list.setNode(stash, position, node);
    }
    case "condition": {
      return condition.setNode(stash, position, node);
    }
    case "choose": {
      return choose.setNode(stash, position, node);
    }
    case "jump": {
      return jump.setNode(stash, node);
    }
    case "loop": {
      return loop.setNode(stash, position, node);
    }
    case "subflow": {
      return subflow.setNode(stash, node);
    }
  }
}
