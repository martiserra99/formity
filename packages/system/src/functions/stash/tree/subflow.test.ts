import { describe, expect, it } from "vitest";

import type { NodeStash, SubflowStash } from "../../../types/session/stash";

import * as subflow from "./subflow";

const a: NodeStash = { name: { self: { none: false, value: "a" }, next: {} } };
const b: NodeStash = { name: { self: { none: false, value: "b" }, next: {} } };

describe("create", () => {
  it("returns an empty stash", () => {
    expect(subflow.create()).toEqual({ type: "subflow", subflow: undefined });
  });
});

describe("copy", () => {
  it("returns a stash that can be changed without changing the original", () => {
    const stash: SubflowStash = { type: "subflow", subflow: a };
    const copy = subflow.copy(stash) as SubflowStash;
    expect(copy).toEqual(stash);
    subflow.setNode(copy, b);
    expect(stash).toEqual({ type: "subflow", subflow: a });
  });
});

describe("getNode", () => {
  it("returns the node", () => {
    const stash: SubflowStash = { type: "subflow", subflow: a };
    expect(subflow.getNode(stash)).toBe(a);
  });

  it("returns null when there is no node", () => {
    const stash: SubflowStash = { type: "subflow", subflow: undefined };
    expect(subflow.getNode(stash)).toBeNull();
  });
});

describe("setNode", () => {
  it("sets the node", () => {
    const stash: SubflowStash = { type: "subflow", subflow: undefined };
    subflow.setNode(stash, a);
    expect(stash).toEqual({ type: "subflow", subflow: a });
  });
});
