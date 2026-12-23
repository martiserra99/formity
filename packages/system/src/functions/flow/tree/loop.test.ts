import { describe, expect, it } from "vitest";

import type { NodeFlow, LoopFlow } from "../../../types/flow/loose";

import * as loop from "./loop";

const a: NodeFlow = { view: () => "a" };
const x: NodeFlow = { jump: { id: "x", at: a } };

const flow: LoopFlow = {
  loop: { while: (values, params) => values.n === params.n, do: [a, x] },
};

describe("is", () => {
  it("recognizes a loop", () => {
    expect(loop.is(flow)).toBe(true);
    expect(loop.is(a)).toBe(false);
  });
});

describe("first", () => {
  it("enters the loop when the condition is true", () => {
    expect(loop.first(flow, { n: 1 }, { n: 1 })).toEqual({
      type: "loop",
      index: 0,
    });
  });

  it("returns null when the condition is false", () => {
    expect(loop.first(flow, { n: 1 }, { n: 2 })).toBeNull();
  });

  it("returns null when the loop is empty", () => {
    expect(
      loop.first({ loop: { while: () => true, do: [] } }, {}, {}),
    ).toBeNull();
  });
});

describe("next", () => {
  it("returns the following position, even if the condition is false", () => {
    expect(
      loop.next(flow, { type: "loop", index: 0 }, { n: 1 }, { n: 2 }),
    ).toEqual({ type: "loop", index: 1 });
  });

  it("goes back to the first node after the last one when the condition is true", () => {
    expect(
      loop.next(flow, { type: "loop", index: 1 }, { n: 1 }, { n: 1 }),
    ).toEqual({ type: "loop", index: 0 });
  });

  it("returns null after the last node when the condition is false", () => {
    expect(
      loop.next(flow, { type: "loop", index: 1 }, { n: 1 }, { n: 2 }),
    ).toBeNull();
  });
});

describe("target", () => {
  it("returns the path to a jump", () => {
    expect(loop.target(flow, "x")).toEqual([
      { type: "loop", index: 1 },
      { type: "jump" },
    ]);
  });

  it("returns null when there is no jump with the id", () => {
    expect(loop.target(flow, "z")).toBeNull();
  });
});

describe("at", () => {
  it("returns the node at the position", () => {
    expect(loop.at(flow, { type: "loop", index: 1 })).toBe(x);
  });
});
