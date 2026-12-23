import { describe, expect, it } from "vitest";

import type { NodeStash, LoopStash } from "../../../types/session/stash";
import type { Position } from "../../../types/session/position";

import * as loop from "./loop";

const a: NodeStash = { name: { self: { none: false, value: "a" }, next: {} } };
const b: NodeStash = { name: { self: { none: false, value: "b" }, next: {} } };

const position: Position = { type: "loop", index: 1 };

describe("create", () => {
  it("returns an empty stash", () => {
    expect(loop.create()).toEqual({ type: "loop", do: {} });
  });
});

describe("copy", () => {
  it("returns a stash that can be changed without changing the original", () => {
    const stash: LoopStash = { type: "loop", do: { 1: a } };
    const copy = loop.copy(stash) as LoopStash;
    expect(copy).toEqual(stash);
    loop.setNode(copy, position, b);
    expect(stash).toEqual({ type: "loop", do: { 1: a } });
  });
});

describe("getNode", () => {
  it("returns the node at the position", () => {
    const stash: LoopStash = { type: "loop", do: { 1: a } };
    expect(loop.getNode(stash, position)).toBe(a);
  });

  it("returns null when there is no node", () => {
    const stash: LoopStash = { type: "loop", do: {} };
    expect(loop.getNode(stash, position)).toBeNull();
  });
});

describe("setNode", () => {
  it("sets the node at the position", () => {
    const stash: LoopStash = { type: "loop", do: {} };
    loop.setNode(stash, position, a);
    expect(stash).toEqual({ type: "loop", do: { 1: a } });
  });
});
