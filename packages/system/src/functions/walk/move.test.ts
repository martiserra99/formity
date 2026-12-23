import { describe, expect, it } from "vitest";

import type { NodeFlow, Flow } from "../../types/flow/loose";
import type { Position } from "../../types/session/position";

import * as move from "./move";

const a: NodeFlow = { view: () => "a" };
// It only has nodes when the values and the params have the same `n`.
const condition: NodeFlow = {
  condition: {
    if: (values, params) => values.n === params.n,
    then: [a],
    else: [],
  },
};

describe("firstLeaf", () => {
  it("returns the first leaf of the flow", () => {
    const flow: Flow = [condition, a];
    expect(move.firstLeaf(flow, { n: 1 }, { n: 1 })).toEqual([
      { type: "list", index: 0 },
      { type: "condition", branch: "then", index: 0 },
    ]);
    expect(move.firstLeaf(flow, { n: 1 }, { n: 2 })).toEqual([
      { type: "list", index: 1 },
    ]);
  });

  it("returns null when there are no leaves", () => {
    expect(move.firstLeaf([[]], {}, {})).toBeNull();
  });
});

describe("nextLeaf", () => {
  it("returns the next leaf in the same tree", () => {
    expect(
      move.nextLeaf(
        [[a, a], a],
        [
          { type: "list", index: 0 },
          { type: "list", index: 0 },
        ],
        {},
        {},
      ),
    ).toEqual([
      { type: "list", index: 0 },
      { type: "list", index: 1 },
    ]);
  });

  it("leaves the trees that have ended", () => {
    const flow: Flow = [[[a]], condition, a];
    const path: Position[] = [
      { type: "list", index: 0 },
      { type: "list", index: 0 },
      { type: "list", index: 0 },
    ];
    expect(move.nextLeaf(flow, path, { n: 1 }, { n: 1 })).toEqual([
      { type: "list", index: 1 },
      { type: "condition", branch: "then", index: 0 },
    ]);
    expect(move.nextLeaf(flow, path, { n: 1 }, { n: 2 })).toEqual([
      { type: "list", index: 2 },
    ]);
  });

  it("returns null at the end of the flow", () => {
    expect(
      move.nextLeaf(
        [a, [a]],
        [
          { type: "list", index: 1 },
          { type: "list", index: 0 },
        ],
        {},
        {},
      ),
    ).toBeNull();
  });
});

describe("targetLeaf", () => {
  const flow: Flow = [a, { jump: { id: "x", at: condition } }, a];

  it("returns the first leaf inside the jump", () => {
    expect(move.targetLeaf(flow, "x", { n: 1 }, { n: 1 })).toEqual([
      { type: "list", index: 1 },
      { type: "jump" },
      { type: "condition", branch: "then", index: 0 },
    ]);
  });

  it("returns the leaf that follows the jump when there are none inside", () => {
    expect(move.targetLeaf(flow, "x", { n: 1 }, { n: 2 })).toEqual([
      { type: "list", index: 2 },
    ]);
  });

  it("throws when there is no jump with the id", () => {
    expect(() => move.targetLeaf(flow, "y", {}, {})).toThrow(
      'no jump with id "y"',
    );
  });
});
