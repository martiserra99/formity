import { expect, it } from "vitest";

import type { NodeFlow } from "../../types/flow/loose";
import type { State } from "../../types/session/state";

import { start } from "./start";

const view: NodeFlow = { view: () => null };

const submit: NodeFlow = { submit: () => ({}) };

const variables: NodeFlow = {
  variables: (values, params) => ({ b: values.a, c: params.c }),
};

it("begins at the first step", () => {
  expect(
    start({ flow: [variables, view], values: { a: 1 }, params: { c: 2 } }),
  ).toEqual({
    state: {
      stack: [
        { path: [{ type: "list", index: 1 }], values: { a: 1, b: 1, c: 2 } },
      ],
      stash: { type: "list", list: {} },
    },
    pending: 0,
  });
});

it("has an empty stack when there is no step", () => {
  expect(start({ flow: [], values: {}, params: {} }).state.stack).toEqual([]);
});

it("resumes from the initial state", () => {
  const initialState: State = {
    stack: [{ path: [{ type: "list", index: 1 }], values: {} }],
    stash: { type: "list", list: {} },
  };
  expect(
    start({ flow: [view, view], values: {}, params: {}, initialState }),
  ).toEqual({ state: initialState, pending: 0 });
});

it("throws when the flow begins with a submit", () => {
  expect(() => start({ flow: [submit, view], values: {}, params: {} })).toThrow(
    "A flow cannot begin with a submit",
  );
});
