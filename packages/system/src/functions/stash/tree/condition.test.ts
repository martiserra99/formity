import { describe, expect, it } from "vitest";

import type { NodeStash, ConditionStash } from "../../../types/session/stash";
import type { Position } from "../../../types/session/position";

import * as condition from "./condition";

const a: NodeStash = { name: { self: { none: false, value: "a" }, next: {} } };
const b: NodeStash = { name: { self: { none: false, value: "b" }, next: {} } };

const inThen: Position = { type: "condition", branch: "then", index: 1 };
const inElse: Position = { type: "condition", branch: "else", index: 2 };

describe("create", () => {
  it("returns an empty stash", () => {
    expect(condition.create()).toEqual({
      type: "condition",
      then: {},
      else: {},
    });
  });
});

describe("copy", () => {
  it("returns a stash that can be changed without changing the original", () => {
    const stash: ConditionStash = {
      type: "condition",
      then: { 1: a },
      else: { 2: a },
    };
    const copy = condition.copy(stash) as ConditionStash;
    expect(copy).toEqual(stash);
    condition.setNode(copy, inThen, b);
    condition.setNode(copy, inElse, b);
    expect(stash).toEqual({
      type: "condition",
      then: { 1: a },
      else: { 2: a },
    });
  });
});

describe("getNode", () => {
  it("returns the node at the position", () => {
    const stash: ConditionStash = {
      type: "condition",
      then: { 1: a },
      else: { 2: b },
    };
    expect(condition.getNode(stash, inThen)).toBe(a);
    expect(condition.getNode(stash, inElse)).toBe(b);
  });

  it("returns null when there is no node", () => {
    const stash: ConditionStash = { type: "condition", then: {}, else: {} };
    expect(condition.getNode(stash, inThen)).toBeNull();
    expect(condition.getNode(stash, inElse)).toBeNull();
  });
});

describe("setNode", () => {
  it("sets the node at the position", () => {
    const stash: ConditionStash = { type: "condition", then: {}, else: {} };
    condition.setNode(stash, inThen, a);
    condition.setNode(stash, inElse, b);
    expect(stash).toEqual({
      type: "condition",
      then: { 1: a },
      else: { 2: b },
    });
  });
});
