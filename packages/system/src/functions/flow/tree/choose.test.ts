import { describe, expect, it } from "vitest";

import type { NodeFlow, ChooseFlow } from "../../../types/flow/loose";

import * as choose from "./choose";

const a: NodeFlow = { view: () => "a" };
const x: NodeFlow = { jump: { id: "x", at: a } };
const y: NodeFlow = { jump: { id: "y", at: a } };

const flow: ChooseFlow = {
  choose: {
    branches: [
      { case: (values) => values.n === 0, then: [] },
      { case: (values, params) => values.n === params.n, then: [a, x] },
      { case: (values) => values.n === 1, then: [a] },
    ],
    default: [a, a, y],
  },
};

describe("is", () => {
  it("recognizes a choose", () => {
    expect(choose.is(flow)).toBe(true);
    expect(choose.is(a)).toBe(false);
  });
});

describe("first", () => {
  it("enters the first branch whose case is true", () => {
    expect(choose.first(flow, { n: 1 }, { n: 1 })).toEqual({
      type: "choose",
      branch: 1,
      index: 0,
    });
  });

  it("enters the default, as branch -1, when no case is true", () => {
    expect(choose.first(flow, { n: 2 }, { n: 1 })).toEqual({
      type: "choose",
      branch: -1,
      index: 0,
    });
  });

  it("returns null when the picked branch is empty, without trying the others", () => {
    expect(choose.first(flow, { n: 0 }, { n: 0 })).toBeNull();
  });

  it("returns null when the default is picked and empty", () => {
    expect(
      choose.first({ choose: { branches: [], default: [] } }, {}, {}),
    ).toBeNull();
  });
});

describe("next", () => {
  it("returns the following position in the same branch", () => {
    expect(choose.next(flow, { type: "choose", branch: -1, index: 1 })).toEqual(
      { type: "choose", branch: -1, index: 2 },
    );
  });

  it("returns null at the last node of the branch", () => {
    expect(
      choose.next(flow, { type: "choose", branch: 1, index: 1 }),
    ).toBeNull();
  });
});

describe("target", () => {
  it("returns the path to a jump in a branch or in the default", () => {
    expect(choose.target(flow, "x")).toEqual([
      { type: "choose", branch: 1, index: 1 },
      { type: "jump" },
    ]);
    expect(choose.target(flow, "y")).toEqual([
      { type: "choose", branch: -1, index: 2 },
      { type: "jump" },
    ]);
  });

  it("returns null when there is no jump with the id", () => {
    expect(choose.target(flow, "z")).toBeNull();
  });
});

describe("at", () => {
  it("returns the node at the position", () => {
    expect(choose.at(flow, { type: "choose", branch: 1, index: 1 })).toBe(x);
    expect(choose.at(flow, { type: "choose", branch: -1, index: 2 })).toBe(y);
  });
});
