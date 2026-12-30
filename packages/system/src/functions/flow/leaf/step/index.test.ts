import { expect, it } from "vitest";

import * as step from "./index";

it("recognizes a view and a form", () => {
  expect(step.is({ view: () => "a" })).toBe(true);
  expect(step.is({ form: { fields: () => ({}), render: () => "a" } })).toBe(
    true,
  );
  expect(step.is({ action: () => ({}) })).toBe(false);
});
