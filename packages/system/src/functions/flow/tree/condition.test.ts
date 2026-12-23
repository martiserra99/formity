import { describe, expect, it } from "vitest";

import type { NodeFlow, ConditionFlow } from "../../../types/flow/loose";

import * as condition from "./condition";

const a: NodeFlow = { view: () => "a" };
const x: NodeFlow = { jump: { id: "x", at: a } };
const y: NodeFlow = { jump: { id: "y", at: a } };

const flow: ConditionFlow = {
  condition: {
    if: (values, params) => values.n === params.n,
    then: [a, x],
    else: [a, a, y],
  },
};

describe("is", () => {
  it("recognizes a condition", () => {
    expect(condition.is(flow)).toBe(true);
    expect(condition.is(a)).toBe(false);
  });
});

describe("first", () => {
  it("enters then when the condition is true", () => {
    expect(condition.first(flow, { n: 1 }, { n: 1 })).toEqual({
      type: "condition",
      branch: "then",
      index: 0,
    });
  });

  it("enters else when the condition is false", () => {
    expect(condition.first(flow, { n: 1 }, { n: 2 })).toEqual({
      type: "condition",
      branch: "else",
      index: 0,
    });
  });

  it("returns null when the picked branch is empty", () => {
    const empty: ConditionFlow = {
      condition: { if: () => true, then: [], else: [a] },
    };
    expect(condition.first(empty, {}, {})).toBeNull();
  });
});

describe("next", () => {
  it("returns the following position in the same branch", () => {
    expect(
      condition.next(flow, { type: "condition", branch: "else", index: 1 }),
    ).toEqual({ type: "condition", branch: "else", index: 2 });
  });

  it("returns null at the last node of the branch", () => {
    expect(
      condition.next(flow, { type: "condition", branch: "then", index: 1 }),
    ).toBeNull();
  });
});

describe("target", () => {
  it("returns the path to a jump in either branch", () => {
    expect(condition.target(flow, "x")).toEqual([
      { type: "condition", branch: "then", index: 1 },
      { type: "jump" },
    ]);
    expect(condition.target(flow, "y")).toEqual([
      { type: "condition", branch: "else", index: 2 },
      { type: "jump" },
    ]);
  });

  it("returns null when there is no jump with the id", () => {
    expect(condition.target(flow, "z")).toBeNull();
  });
});

describe("at", () => {
  it("returns the node at the position", () => {
    expect(
      condition.at(flow, { type: "condition", branch: "then", index: 1 }),
    ).toBe(x);
    expect(
      condition.at(flow, { type: "condition", branch: "else", index: 2 }),
    ).toBe(y);
  });
});
