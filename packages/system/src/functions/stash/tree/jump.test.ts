import { describe, expect, it } from "vitest";

import type { NodeStash, JumpStash } from "../../../types/session/stash";

import * as jump from "./jump";

const a: NodeStash = { name: { self: { none: false, value: "a" }, next: {} } };
const b: NodeStash = { name: { self: { none: false, value: "b" }, next: {} } };

describe("create", () => {
  it("returns an empty stash", () => {
    expect(jump.create()).toEqual({ type: "jump", at: undefined });
  });
});

describe("copy", () => {
  it("returns a stash that can be changed without changing the original", () => {
    const stash: JumpStash = { type: "jump", at: a };
    const copy = jump.copy(stash) as JumpStash;
    expect(copy).toEqual(stash);
    jump.setNode(copy, b);
    expect(stash).toEqual({ type: "jump", at: a });
  });
});

describe("getNode", () => {
  it("returns the node", () => {
    const stash: JumpStash = { type: "jump", at: a };
    expect(jump.getNode(stash)).toBe(a);
  });

  it("returns null when there is no node", () => {
    const stash: JumpStash = { type: "jump", at: undefined };
    expect(jump.getNode(stash)).toBeNull();
  });
});

describe("setNode", () => {
  it("sets the node", () => {
    const stash: JumpStash = { type: "jump", at: undefined };
    jump.setNode(stash, a);
    expect(stash).toEqual({ type: "jump", at: a });
  });
});
