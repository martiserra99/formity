import { expect, it } from "vitest";

import * as view from "./view";

it("recognizes a view", () => {
  expect(view.is({ view: () => "a" })).toBe(true);
  expect(view.is({ form: { fields: () => ({}), render: () => "a" } })).toBe(
    false,
  );
});
