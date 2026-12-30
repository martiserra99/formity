import { describe, expect, it } from "vitest";

import type { NodeFlow, Flow } from "../../types/flow/loose";

import * as walk from "./index";

const a: NodeFlow = { view: () => "a" };
const variables: NodeFlow = {
  variables: (values, params) => ({ n: Number(values.n) + Number(params.p) }),
};

describe("firstWalk", () => {
  it("returns the frame of the first leaf", () => {
    expect(walk.firstWalk([a], { n: 1 }, {})).toEqual({
      path: [{ type: "list", index: 0 }],
      values: { n: 1 },
    });
  });

  it("continues through variables, merging their result into the values", () => {
    const values = { n: 1, m: 1 };
    expect(walk.firstWalk([variables, variables, a], values, { p: 2 })).toEqual(
      { path: [{ type: "list", index: 2 }], values: { n: 5, m: 1 } },
    );
    expect(values).toEqual({ n: 1, m: 1 });
  });

  it("stops at an action", () => {
    const action: NodeFlow = { action: () => ({}) };
    expect(walk.firstWalk([action, a], {}, {})).toEqual({
      path: [{ type: "list", index: 0 }],
      values: {},
    });
  });

  it("returns null when the end of the flow is reached", () => {
    expect(walk.firstWalk([], {}, {})).toBeNull();
    expect(walk.firstWalk([variables], {}, {})).toBeNull();
  });
});

describe("nextWalk", () => {
  it("returns the frame of the next leaf, continuing through variables", () => {
    expect(
      walk.nextWalk(
        [a, variables, a],
        [{ type: "list", index: 0 }],
        { n: 1 },
        { p: 2 },
      ),
    ).toEqual({ path: [{ type: "list", index: 2 }], values: { n: 3 } });
  });

  it("returns null when the end of the flow is reached", () => {
    expect(walk.nextWalk([a], [{ type: "list", index: 0 }], {}, {})).toBeNull();
  });
});

describe("targetWalk", () => {
  it("returns the frame of the first leaf from the jump, continuing through variables", () => {
    const flow: Flow = [a, { jump: { id: "x", at: variables } }, a];
    expect(walk.targetWalk(flow, "x", { n: 1 }, { p: 2 })).toEqual({
      path: [{ type: "list", index: 2 }],
      values: { n: 3 },
    });
  });

  it("returns null when the end of the flow is reached", () => {
    expect(
      walk.targetWalk([{ jump: { id: "x", at: [] } }], "x", {}, {}),
    ).toBeNull();
  });
});
