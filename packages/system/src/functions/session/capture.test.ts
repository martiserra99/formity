import { expect, it } from "vitest";

import type { NodeFlow, Flow } from "../../types/flow/loose";
import type { Session } from "../../types/session/session";

import { capture } from "./capture";

const session: Session = {
  state: {
    stack: [{ path: [{ type: "list", index: 0 }], values: { id: "x" } }],
    stash: { type: "list", list: {} },
  },
  pending: 0,
};

it("returns the same state at a view", () => {
  const flow: Flow = [{ view: () => null }];
  expect(capture({ flow, session, fields: {}, params: {} })).toBe(
    session.state,
  );
});

it("saves the fields of a form under their keys, ignoring unknown ones", () => {
  const form: NodeFlow = {
    form: {
      fields: (values, params) => ({
        name: ["", [String(values.id), String(params.lang)]],
      }),
      render: () => null,
    },
  };
  const fields = { name: "a", other: "b" };
  const state = capture({
    flow: [form],
    session,
    fields,
    params: { lang: "en" },
  });
  const en = { self: { none: false, value: "a" }, next: {} };
  const x = { self: { none: true }, next: { en } };
  expect(state).toEqual({
    stack: session.state.stack,
    stash: {
      type: "list",
      list: { 0: { name: { self: { none: true }, next: { x } } } },
    },
  });
  expect(session.state.stash).toEqual({ type: "list", list: {} });
});

it("throws when there is no current step", () => {
  const none: Session = { ...session, state: { ...session.state, stack: [] } };
  expect(() =>
    capture({ flow: [], session: none, fields: {}, params: {} }),
  ).toThrow("There is no current step to capture");
});
