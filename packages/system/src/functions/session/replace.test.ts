import { expect, it } from "vitest";

import type { State } from "../../types/session/state";

import { replace } from "./replace";

it("replaces the state and keeps the pending submits", () => {
  const before: State = { stack: [], stash: { type: "list", list: {} } };
  const after: State = { ...before, stack: [{ path: [], values: {} }] };
  replace({
    state: after,
    onSession: (update) => {
      expect(update({ state: before, pending: 2 })).toEqual({
        state: after,
        pending: 2,
      });
    },
  });
  expect.assertions(1);
});
