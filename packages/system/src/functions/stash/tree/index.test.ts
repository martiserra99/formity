import { describe, expect, it } from "vitest";

import type { FormStash, TreeStash } from "../../../types/session/stash";
import type { Position } from "../../../types/session/position";

import * as tree from "./index";

const empty: TreeStash = { type: "list", list: {} };

const form: FormStash = {
  name: { self: { none: false, value: "a" }, next: {} },
};

describe.each<{ name: string; position: Position; stash: TreeStash }>([
  {
    name: "list",
    position: { type: "list", index: 1 },
    stash: { type: "list", list: { 1: form } },
  },
  {
    name: "condition",
    position: { type: "condition", branch: "then", index: 1 },
    stash: { type: "condition", then: { 1: form }, else: {} },
  },
  {
    name: "choose",
    position: { type: "choose", branch: 0, index: 1 },
    stash: { type: "choose", branches: { 0: { 1: form } }, default: {} },
  },
  {
    name: "jump",
    position: { type: "jump" },
    stash: { type: "jump", at: form },
  },
  {
    name: "loop",
    position: { type: "loop", index: 1 },
    stash: { type: "loop", do: { 1: form } },
  },
  {
    name: "subflow",
    position: { type: "subflow" },
    stash: { type: "subflow", subflow: form },
  },
])("$name", (item) => {
  const path: Position[] = [{ type: "list", index: 0 }, item.position];
  const stash: TreeStash = { type: "list", list: { 0: item.stash } };

  it("is handled by get", () => {
    expect(tree.get(stash, path, "name", [], "default")).toBe("a");
    expect(tree.get(empty, path, "name", [], "default")).toBe("default");
  });

  it("is handled by set, which creates it when it does not exist", () => {
    expect(tree.set(empty, path, "name", [], "a")).toEqual(stash);
    expect(empty).toEqual({ type: "list", list: {} });
  });

  it("is copied by set when it exists", () => {
    const updated = tree.set(stash, path, "name", [], "b");
    expect(tree.get(updated, path, "name", [], "default")).toBe("b");
    expect(tree.get(stash, path, "name", [], "default")).toBe("a");
  });
});

describe("set", () => {
  it("keeps the values of the other forms and fields", () => {
    const first: Position[] = [
      { type: "list", index: 0 },
      { type: "list", index: 0 },
    ];
    const second: Position[] = [
      { type: "list", index: 0 },
      { type: "list", index: 1 },
    ];
    let stash = tree.set(empty, first, "name", [], "a");
    stash = tree.set(stash, first, "other", [], "b");
    stash = tree.set(stash, second, "name", [], "c");
    expect(tree.get(stash, first, "name", [], "default")).toBe("a");
    expect(tree.get(stash, first, "other", [], "default")).toBe("b");
    expect(tree.get(stash, second, "name", [], "default")).toBe("c");
  });
});
