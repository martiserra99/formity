import { describe, expect, it } from "vitest";

import type { NodeFlow, JumpFlow } from "../../../types/flow/loose";

import * as jump from "./jump";

const a: NodeFlow = { view: () => "a" };
const y: NodeFlow = { jump: { id: "y", at: a } };

const flow: JumpFlow = { jump: { id: "x", at: y } };

describe("is", () => {
  it("recognizes a jump", () => {
    expect(jump.is(flow)).toBe(true);
    expect(jump.is(a)).toBe(false);
  });
});

describe("first", () => {
  it("returns the position of its node", () => {
    expect(jump.first()).toEqual({ type: "jump" });
  });
});

describe("next", () => {
  it("returns null, since it has a single node", () => {
    expect(jump.next()).toBeNull();
  });
});

describe("target", () => {
  it("returns the path to its node when the id is its own", () => {
    expect(jump.target(flow, "x")).toEqual([{ type: "jump" }]);
  });

  it("returns the path to a jump inside its node", () => {
    expect(jump.target(flow, "y")).toEqual([
      { type: "jump" },
      { type: "jump" },
    ]);
  });

  it("returns null when there is no jump with the id", () => {
    expect(jump.target(flow, "z")).toBeNull();
  });
});

describe("at", () => {
  it("returns its node", () => {
    expect(jump.at(flow)).toBe(y);
  });
});
