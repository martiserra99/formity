import { expect, it } from "vitest";

import * as action from "./action";

it("recognizes an action", () => {
  expect(action.is({ action: () => ({}) })).toBe(true);
  expect(action.is({ variables: () => ({}) })).toBe(false);
});
