import { expect, it } from "vitest";

import * as form from "./form";

it("recognizes a form", () => {
  expect(form.is({ form: { fields: () => ({}), render: () => "a" } })).toBe(
    true,
  );
  expect(form.is({ view: () => "a" })).toBe(false);
});
