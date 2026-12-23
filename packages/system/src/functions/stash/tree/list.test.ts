import { describe, expect, it } from "vitest";

import type { NodeStash, ListStash } from "../../../types/session/stash";
import type { Position } from "../../../types/session/position";

import * as list from "./list";

const a: NodeStash = { name: { self: { none: false, value: "a" }, next: {} } };
const b: NodeStash = { name: { self: { none: false, value: "b" }, next: {} } };

const position: Position = { type: "list", index: 1 };

describe("create", () => {
  it("returns an empty stash", () => {
    expect(list.create()).toEqual({ type: "list", list: {} });
  });
});

describe("copy", () => {
  it("returns a stash that can be changed without changing the original", () => {
    const stash: ListStash = { type: "list", list: { 1: a } };
    const copy = list.copy(stash) as ListStash;
    expect(copy).toEqual(stash);
    list.setNode(copy, position, b);
    expect(stash).toEqual({ type: "list", list: { 1: a } });
  });
});

describe("getNode", () => {
  it("returns the node at the position", () => {
    const stash: ListStash = { type: "list", list: { 1: a } };
    expect(list.getNode(stash, position)).toBe(a);
  });

  it("returns null when there is no node", () => {
    const stash: ListStash = { type: "list", list: {} };
    expect(list.getNode(stash, position)).toBeNull();
  });
});

describe("setNode", () => {
  it("sets the node at the position", () => {
    const stash: ListStash = { type: "list", list: {} };
    list.setNode(stash, position, a);
    expect(stash).toEqual({ type: "list", list: { 1: a } });
  });
});
