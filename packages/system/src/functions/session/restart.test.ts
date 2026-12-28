import { expect, it } from "vitest";

import type { NodeFlow } from "../../types/flow/loose";
import type { OnSession } from "../../types/flow/handlers/loose";
import type { Session } from "../../types/session/session";
import type { Frame } from "../../types/session/frame";

import { restart } from "./restart";

const view: NodeFlow = { view: () => null };

const form: NodeFlow = {
  form: { fields: () => ({ name: ["", []] }), render: () => null },
};

const frame = (index: number, values: Record<string, unknown>): Frame => ({
  path: [{ type: "list", index }],
  values,
});

// The arguments shared by the tests, with the sessions given to `onSession`.
function setup() {
  const session: Session = {
    state: {
      stack: [frame(0, { a: 1 }), frame(1, { a: 1, name: "a" })],
      stash: {
        type: "list",
        list: { 0: { name: { self: { none: false, value: "a" }, next: {} } } },
      },
    },
    pending: 2,
  };
  const sessions = [session];
  const onSession: OnSession = (update) => {
    sessions.push(update(sessions.at(-1)!));
  };
  const args = { flow: [form, view], values: { a: 1 }, params: {}, onSession };
  return { args, last: () => sessions.at(-1)! };
}

it("returns to the first step without the fields, keeping the pending submits", () => {
  const test = setup();
  restart(test.args);
  expect(test.last()).toEqual({
    state: { stack: [frame(0, { a: 1 })], stash: { type: "list", list: {} } },
    pending: 2,
  });
});
