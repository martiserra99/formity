import { expect, it, vi } from "vitest";

import type { ActionFlow, NodeFlow } from "../../types/flow/loose";
import type { OnSession } from "../../types/flow/handlers/loose";
import type { Session } from "../../types/session";
import type { Frame } from "../../types/state/frame";
import type { Stash } from "../../types/state/stash";

import { jump } from "./jump";

const form: NodeFlow = {
  form: { fields: () => ({ name: ["", []] }), render: () => null },
};

const target: NodeFlow = { jump: { id: "x", at: { view: () => null } } };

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
  const action = vi.fn<ActionFlow["action"]>();
  const args = {
    session,
    fields: { name: "a" },
    params: { p: 1 },
    onSession,
  };
  return { args, action, last: () => sessions.at(-1)! };
}

it("goes to the jump with the fields in the values, saving them", async () => {
  const test = setup([frame(0, { b: 1 })]);
  await jump({
    flow: [form, { action: test.action }, target],
    id: "x",
    ...test.args,
  });
  expect(test.action).not.toHaveBeenCalled();
  expect(test.last().state).toEqual({
    stack: [
      frame(0, { b: 1 }),
      {
        path: [{ type: "list", index: 2 }, { type: "jump" }],
        values: { b: 1, name: "a" },
      },
    ],
    stash: saved,
  });
});

it("is rejected when there is no jump with the id", async () => {
  const test = setup([frame(0)]);
  await expect(
    jump({ flow: [form, { action: test.action }], id: "x", ...test.args }),
  ).rejects.toThrow('no jump with id "x"');
  expect(test.action).not.toHaveBeenCalled();
});
