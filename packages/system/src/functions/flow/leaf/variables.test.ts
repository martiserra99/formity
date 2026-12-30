import { expect, it } from "vitest";

import * as variables from "./variables";

it("recognizes variables", () => {
  expect(variables.is({ variables: () => ({}) })).toBe(true);
  expect(variables.is({ action: () => ({}) })).toBe(false);
});
