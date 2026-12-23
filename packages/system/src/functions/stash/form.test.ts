import { describe, expect, it } from "vitest";

import type { FormStash } from "../../types/session/stash";

import * as form from "./form";

// It has a value for `name`, and another one for `name` under the key "x".
const stash: FormStash = {
  name: {
    self: { none: false, value: "a" },
    next: { x: { self: { none: false, value: "b" }, next: {} } },
  },
};

describe("get", () => {
  it("returns the value under the keys", () => {
    expect(form.get(stash, "name", [], "default")).toBe("a");
    expect(form.get(stash, "name", ["x"], "default")).toBe("b");
  });

  it("returns the default value when there is none", () => {
    expect(form.get(stash, "other", [], "default")).toBe("default");
    expect(form.get(stash, "name", ["y"], "default")).toBe("default");
    expect(form.get(stash, "toString", [], "default")).toBe("default");
  });

  it("returns the default value when there are only values under more keys", () => {
    const nested = form.set({}, "name", ["x"], "b");
    expect(form.get(nested, "name", [], "default")).toBe("default");
  });

  it("returns undefined when it is the value", () => {
    const saved = form.set({}, "name", [], undefined);
    expect(form.get(saved, "name", [], "default")).toBeUndefined();
  });
});

describe("set", () => {
  it("creates the field and its keys", () => {
    expect(form.set({}, "name", ["x"], "b")).toEqual({
      name: {
        self: { none: true },
        next: { x: { self: { none: false, value: "b" }, next: {} } },
      },
    });
  });

  it("keeps the other values", () => {
    const updated = form.set(
      form.set(stash, "name", [], "c"),
      "other",
      [],
      "d",
    );
    expect(form.get(updated, "name", [], "default")).toBe("c");
    expect(form.get(updated, "name", ["x"], "default")).toBe("b");
    expect(form.get(updated, "other", [], "default")).toBe("d");
  });

  it("does not change the given stash", () => {
    const before = structuredClone(stash);
    form.set(stash, "name", ["x"], "c");
    form.set(stash, "name", ["y"], "c");
    expect(stash).toEqual(before);
  });
});
