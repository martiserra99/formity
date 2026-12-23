import { describe, expect, it } from "vitest";

import type { NodeFlow, TreeFlow } from "../../../types/flow/loose";
import type { Position } from "../../../types/session/position";

import * as tree from "./index";

const a: NodeFlow = { view: () => "a" };
const x: NodeFlow = { jump: { id: "x", at: a } };
const list = [a, x];

type Tree = {
  name: string;
  flow: TreeFlow;
  first: Position;
  next: Position | null;
  node: NodeFlow;
  target: Position[];
};

// `next` and `node` are the ones that correspond to the position in `first`.
const trees: Tree[] = [
  {
    name: "list",
    flow: list,
    first: { type: "list", index: 0 },
    next: { type: "list", index: 1 },
    node: a,
    target: [{ type: "list", index: 1 }, { type: "jump" }],
  },
  {
    name: "condition",
    flow: {
      condition: {
        if: (values, params) => values.n === params.n,
        then: list,
        else: [],
      },
    },
    first: { type: "condition", branch: "then", index: 0 },
    next: { type: "condition", branch: "then", index: 1 },
    node: a,
    target: [{ type: "condition", branch: "then", index: 1 }, { type: "jump" }],
  },
  {
    name: "choose",
    flow: {
      choose: {
        branches: [
          { case: (values, params) => values.n === params.n, then: list },
        ],
        default: [],
      },
    },
    first: { type: "choose", branch: 0, index: 0 },
    next: { type: "choose", branch: 0, index: 1 },
    node: a,
    target: [{ type: "choose", branch: 0, index: 1 }, { type: "jump" }],
  },
  {
    name: "jump",
    flow: { jump: { id: "x", at: a } },
    first: { type: "jump" },
    next: null,
    node: a,
    target: [{ type: "jump" }],
  },
  {
    name: "loop",
    flow: {
      loop: { while: (values, params) => values.n === params.n, do: [x] },
    },
    first: { type: "loop", index: 0 },
    next: { type: "loop", index: 0 },
    node: x,
    target: [{ type: "loop", index: 0 }, { type: "jump" }],
  },
  {
    name: "subflow",
    flow: { subflow: list },
    first: { type: "subflow" },
    next: null,
    node: list,
    target: [{ type: "subflow" }, { type: "list", index: 1 }, { type: "jump" }],
  },
];

describe.each(trees)("$name", (item) => {
  it("is a tree", () => {
    expect(tree.is(item.flow)).toBe(true);
  });

  it("is handled by first, next, target and at", () => {
    const values = { n: 1 };
    const params = { n: 1 };
    expect(tree.first(item.flow, values, params)).toEqual(item.first);
    expect(tree.next(item.flow, item.first, values, params)).toEqual(item.next);
    expect(tree.target(item.flow, "x")).toEqual(item.target);
    expect(tree.at(item.flow, item.first)).toBe(item.node);
  });
});

describe("is", () => {
  it("returns false for a leaf", () => {
    expect(tree.is(a)).toBe(false);
  });
});

describe("find", () => {
  const flow: TreeFlow = [a, { subflow: list }];

  it("returns the node at the end of the path", () => {
    expect(
      tree.find(flow, [
        { type: "list", index: 1 },
        { type: "subflow" },
        { type: "list", index: 1 },
      ]),
    ).toBe(x);
  });

  it("returns the flow itself when the path is empty", () => {
    expect(tree.find(flow, [])).toBe(flow);
  });
});
