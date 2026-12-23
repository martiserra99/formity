import { expect, it } from "vitest";

import type { NodeFlow } from "../../types/flow/loose";
import type { OnSession } from "../../types/flow/handlers/loose";
import type { Session } from "../../types/session/session";
import type { Frame } from "../../types/session/frame";
import type { Stash } from "../../types/session/stash";

import { back } from "./back";

const view: NodeFlow = { view: () => null };

const form: NodeFlow = {
  form: { fields: () => ({ name: ["", []] }), render: () => null },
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
  const args = {
    session,
    fields: { name: "a" },
    params: { p: 1 },
    onSession,
  };
  return { args, last: () => sessions.at(-1)! };
}

it("goes to the previous step, saving the fields of the current one", () => {
  const test = setup([frame(1), frame(0)]);
  back({ flow: [form, view], ...test.args });
  expect(test.last().state).toEqual({ stack: [frame(1)], stash: saved });
});

it("stays at the current step when there is no previous one, saving its fields", () => {
  const test = setup([frame(0)]);
  back({ flow: [form], ...test.args });
  expect(test.last().state).toEqual({ stack: [frame(0)], stash: saved });
});

it("goes to the previous step when there is a submit between them", () => {
  const submit: NodeFlow = { submit: () => ({}) };
  const test = setup([frame(0), frame(2)]);
  back({ flow: [view, submit, view], ...test.args });
  expect(test.last().state.stack).toEqual([frame(0)]);
});
