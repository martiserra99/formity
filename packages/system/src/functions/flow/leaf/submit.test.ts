import { expect, it } from "vitest";

import * as submit from "./submit";

it("recognizes a submit", () => {
  expect(submit.is({ submit: () => ({}) })).toBe(true);
  expect(submit.is({ variables: () => ({}) })).toBe(false);
});
