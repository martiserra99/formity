import { describe, expect, it } from "vitest";

import type { NodeStash, ChooseStash } from "../../../types/session/stash";
import type { Position } from "../../../types/session/position";

import * as choose from "./choose";

const a: NodeStash = { name: { self: { none: false, value: "a" }, next: {} } };
const b: NodeStash = { name: { self: { none: false, value: "b" }, next: {} } };

const inBranch: Position = { type: "choose", branch: 1, index: 2 };
const inDefault: Position = { type: "choose", branch: -1, index: 3 };

describe("create", () => {
  it("returns an empty stash", () => {
    expect(choose.create()).toEqual({
      type: "choose",
      branches: {},
      default: {},
    });
  });
});

describe("copy", () => {
  it("returns a stash that can be changed without changing the original", () => {
    const stash: ChooseStash = {
      type: "choose",
      branches: { 1: { 2: a } },
      default: { 3: a },
    };
    const copy = choose.copy(stash) as ChooseStash;
    expect(copy).toEqual(stash);
    choose.setNode(copy, inBranch, b);
    choose.setNode(copy, inDefault, b);
    expect(stash).toEqual({
      type: "choose",
      branches: { 1: { 2: a } },
      default: { 3: a },
    });
  });
});

describe("getNode", () => {
  it("returns the node at the position", () => {
    const stash: ChooseStash = {
      type: "choose",
      branches: { 1: { 2: a } },
      default: { 3: b },
    };
    expect(choose.getNode(stash, inBranch)).toBe(a);
    expect(choose.getNode(stash, inDefault)).toBe(b);
  });

  it("returns null when there is no node", () => {
    const stash: ChooseStash = { type: "choose", branches: {}, default: {} };
    expect(choose.getNode(stash, inBranch)).toBeNull();
    expect(choose.getNode(stash, inDefault)).toBeNull();
  });

  it("returns null when the branch only has other nodes", () => {
    const stash: ChooseStash = {
      type: "choose",
      branches: { 1: { 0: a } },
      default: {},
    };
    expect(choose.getNode(stash, inBranch)).toBeNull();
  });
});

describe("setNode", () => {
  it("sets the node at the position", () => {
    const stash: ChooseStash = { type: "choose", branches: {}, default: {} };
    choose.setNode(stash, inBranch, a);
    choose.setNode(stash, inDefault, b);
    expect(stash).toEqual({
      type: "choose",
      branches: { 1: { 2: a } },
      default: { 3: b },
    });
  });

  it("keeps the other nodes of the branch", () => {
    const stash: ChooseStash = {
      type: "choose",
      branches: { 1: { 0: b } },
      default: {},
    };
    choose.setNode(stash, inBranch, a);
    expect(stash.branches).toEqual({ 1: { 0: b, 2: a } });
  });
});
