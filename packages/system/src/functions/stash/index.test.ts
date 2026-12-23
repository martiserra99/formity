import { expect, it } from "vitest";

import type { Stash } from "../../types/session/stash";
import type { Position } from "../../types/session/position";

import * as stash from "./index";

it("gets the values that have been set", () => {
  const empty: Stash = { type: "list", list: {} };
  const path: Position[] = [{ type: "list", index: 0 }];
  const updated = stash.set(empty, path, "name", ["x"], "a");
  expect(stash.get(updated, path, "name", ["x"], "default")).toBe("a");
  expect(stash.get(updated, path, "name", ["y"], "default")).toBe("default");
});
