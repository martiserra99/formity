import { describe, expect, it } from "vitest";

import type { NodeFlow, Flow } from "../../types/flow/loose";
import type { Position } from "../../types/session/position";

import * as within from "./within";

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
  it("returns the same path when it is the one of a leaf", () => {
    expect(within.firstLeaf([a], [{ type: "list", index: 0 }], {}, {})).toEqual(
      [{ type: "list", index: 0 }],
    );
  });

  it("enters the trees, skipping the ones without leaves", () => {
    const flow: Flow = [[], [[], []], [[], condition], a];
    expect(within.firstLeaf(flow, [], { n: 1 }, { n: 1 })).toEqual([
      { type: "list", index: 2 },
      { type: "list", index: 1 },
      { type: "condition", branch: "then", index: 0 },
    ]);
    expect(within.firstLeaf(flow, [], { n: 1 }, { n: 2 })).toEqual([
      { type: "list", index: 3 },
    ]);
  });

  it("returns null when there are no leaves in the tree", () => {
    expect(
      within.firstLeaf([[[]], a], [{ type: "list", index: 0 }], {}, {}),
    ).toBeNull();
  });
});

describe("nextLeaf", () => {
  it("returns the next leaf, skipping the trees without leaves", () => {
    const flow: Flow = [a, [], condition, a];
    expect(
      within.nextLeaf(flow, [{ type: "list", index: 0 }], { n: 1 }, { n: 1 }),
    ).toEqual([
      { type: "list", index: 2 },
      { type: "condition", branch: "then", index: 0 },
    ]);
    expect(
      within.nextLeaf(flow, [{ type: "list", index: 0 }], { n: 1 }, { n: 2 }),
    ).toEqual([{ type: "list", index: 3 }]);
  });

  it("goes back to the start of a loop while its condition is true", () => {
    const flow: Flow = [
      {
        loop: { while: (values, params) => values.n === params.n, do: [a, a] },
      },
    ];
    const last: Position[] = [
      { type: "list", index: 0 },
      { type: "loop", index: 1 },
    ];
    expect(within.nextLeaf(flow, last, { n: 1 }, { n: 1 })).toEqual([
      { type: "list", index: 0 },
      { type: "loop", index: 0 },
    ]);
    expect(within.nextLeaf(flow, last, { n: 1 }, { n: 2 })).toBeNull();
  });

  it("returns null at the end of the tree, without leaving it", () => {
    expect(
      within.nextLeaf(
        [[a], a],
        [
          { type: "list", index: 0 },
          { type: "list", index: 0 },
        ],
        {},
        {},
      ),
    ).toBeNull();
  });
});
