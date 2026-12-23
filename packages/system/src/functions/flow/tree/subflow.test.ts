import { describe, expect, it } from "vitest";

import type { NodeFlow, SubflowFlow } from "../../../types/flow/loose";

import * as subflow from "./subflow";

const a: NodeFlow = { view: () => "a" };
const x: NodeFlow = { jump: { id: "x", at: a } };

const flow: SubflowFlow = { subflow: [a, x] };

describe("is", () => {
  it("recognizes a subflow", () => {
    expect(subflow.is(flow)).toBe(true);
    expect(subflow.is(a)).toBe(false);
  });
});

describe("first", () => {
  it("returns the position of its list", () => {
    expect(subflow.first()).toEqual({ type: "subflow" });
  });
});

describe("next", () => {
  it("returns null, since it has a single list", () => {
    expect(subflow.next()).toBeNull();
  });
});

describe("target", () => {
  it("returns the path to a jump", () => {
    expect(subflow.target(flow, "x")).toEqual([
      { type: "subflow" },
      { type: "list", index: 1 },
      { type: "jump" },
    ]);
  });

  it("returns null when there is no jump with the id", () => {
    expect(subflow.target(flow, "z")).toBeNull();
  });
});

describe("at", () => {
  it("returns its list", () => {
    expect(subflow.at(flow)).toBe(flow.subflow);
  });
});
