import { expect, it, vi } from "vitest";

import type { NodeFlow } from "../../types/flow/loose";
import type { OnSubmit, OnSession } from "../../types/flow/handlers/loose";
import type { Session } from "../../types/session/session";
import type { Frame } from "../../types/session/frame";
import type { Stash } from "../../types/session/stash";

import { next } from "./next";

const view: NodeFlow = { view: () => null };

const form: NodeFlow = {
  form: { fields: () => ({ name: ["", []] }), render: () => null },
};

const submit: NodeFlow = { submit: (values) => ({ name: values.name }) };

const variables: NodeFlow = {
  variables: (_values, params) => ({ v: params.p }),
};

const frame = (index: number, values: Record<string, unknown> = {}): Frame => ({
  path: [{ type: "list", index }],
  values,
});

const empty: Stash = { type: "list", list: {} };

const saved: Stash = {
  type: "list",
  list: { 0: { name: { self: { none: false, value: "a" }, next: {} } } },
};

// The arguments shared by the tests, with the sessions given to `onSession`.
function setup(stack: Frame[]) {
  const session: Session = { state: { stack, stash: empty }, pending: 0 };
  const sessions = [session];
  const onSession: OnSession = (update) => {
    sessions.push(update(sessions.at(-1)!));
  };
  const onSubmit = vi.fn<OnSubmit>();
  const args = {
    session,
    fields: { name: "a" },
    params: { p: 1 },
    onSubmit,
    onSession,
  };
  return { args, onSubmit, last: () => sessions.at(-1)! };
}

it("goes to the next step with the fields in the values, saving them", async () => {
  const test = setup([frame(0, { b: 1 })]);
  await next({ flow: [form, variables, view], ...test.args });
  expect(test.last().state).toEqual({
    stack: [frame(0, { b: 1 }), frame(2, { b: 1, name: "a", v: 1 })],
    stash: saved,
  });
});

it("stays at the current step at the end of the flow, saving its fields", async () => {
  const test = setup([frame(0)]);
  await next({ flow: [form], ...test.args });
  expect(test.last().state).toEqual({ stack: [frame(0)], stash: saved });
});

it("updates the session synchronously when there are no submits", () => {
  const test = setup([frame(0)]);
  void next({ flow: [form, view], ...test.args });
  expect(test.last().state.stack).toHaveLength(2);
});

it("stays at the current step when a submit fails, saving its fields", async () => {
  const test = setup([frame(0)]);
  test.onSubmit.mockRejectedValueOnce(new Error("failed"));
  await expect(
    next({ flow: [form, submit, view], ...test.args }),
  ).rejects.toThrow("failed");
  expect(test.onSubmit.mock.calls).toEqual([[{ name: "a" }]]);
  expect(test.last()).toEqual({
    state: { stack: [frame(0)], stash: saved },
    pending: 0,
  });
});
