import { describe, expect, it } from "vitest";

import type { NodeFlow, ListFlow } from "../../../types/flow/loose";

import * as list from "./list";

const a: NodeFlow = { view: () => "a" };
const x: NodeFlow = { jump: { id: "x", at: a } };

const flow: ListFlow = [a, x];

describe("is", () => {
  it("recognizes a list", () => {
    expect(list.is(flow)).toBe(true);
    expect(list.is(a)).toBe(false);
  });
});

describe("first", () => {
  it("returns the first position", () => {
    expect(list.first(flow)).toEqual({ type: "list", index: 0 });
  });

  it("returns null when the list is empty", () => {
    expect(list.first([])).toBeNull();
  });
});

describe("next", () => {
  it("returns the following position", () => {
    expect(list.next(flow, { type: "list", index: 0 })).toEqual({
      type: "list",
      index: 1,
    });
  });

  it("returns null at the last node", () => {
    expect(list.next(flow, { type: "list", index: 1 })).toBeNull();
  });
});

describe("target", () => {
  it("returns the path to a jump", () => {
    expect(list.target(flow, "x")).toEqual([
      { type: "list", index: 1 },
      { type: "jump" },
    ]);
  });

  it("returns null when there is no jump with the id", () => {
    expect(list.target(flow, "z")).toBeNull();
  });
});

describe("at", () => {
  it("returns the node at the position", () => {
    expect(list.at(flow, { type: "list", index: 1 })).toBe(x);
  });
});
