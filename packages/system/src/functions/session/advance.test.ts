import { expect, it, vi } from "vitest";

import type { NodeFlow } from "../../types/flow/loose";
import type { OnSubmit, OnSession } from "../../types/flow/handlers/loose";
import type { State } from "../../types/session/state";
import type { Session } from "../../types/session/session";
import type { Frame } from "../../types/session/frame";
import type { Stash } from "../../types/session/stash";

import { advance } from "./advance";

const view: NodeFlow = { view: () => null };

const submit: NodeFlow = { submit: (values, params) => ({ values, params }) };

const frame = (index: number, values: Record<string, unknown> = {}): Frame => ({
  path: [{ type: "list", index }],
  values,
});

const empty: Stash = { type: "list", list: {} };

const state = (...stack: Frame[]): State => ({ stack, stash: empty });

// The arguments shared by the tests, with the sessions given to `onSession`.
function setup() {
  const sessions: Session[] = [];
  let session: Session = { state: state(), pending: 0 };
  const onSession: OnSession = (update) => {
    session = update(session);
    sessions.push(session);
  };
  const onSubmit = vi.fn<OnSubmit>();
  const args = {
    state: state(frame(0)),
    params: { p: 1 },
    onSubmit,
    onSession,
  };
  return { args, onSubmit, sessions };
}

it("adds the frame when it is a step", async () => {
  const test = setup();
  await advance({ flow: [view, view], frame: frame(1), ...test.args });
  expect(test.sessions).toEqual([
    { state: state(frame(0), frame(1)), pending: 0 },
  ]);
});

it("keeps the state when there is no frame", async () => {
  const test = setup();
  await advance({ flow: [view], frame: null, ...test.args });
  expect(test.sessions).toEqual([{ state: state(frame(0)), pending: 0 }]);
});

it("awaits a submit and continues to the next step", async () => {
  const test = setup();
  await advance({ flow: [view, submit, view], frame: frame(1), ...test.args });
  expect(test.sessions).toEqual([
    { state: state(frame(0)), pending: 0 },
    { state: state(frame(0)), pending: 1 },
    { state: state(frame(0)), pending: 0 },
    { state: state(frame(0), frame(2)), pending: 0 },
  ]);
});

it("awaits several submits in order with the values at each one", async () => {
  const test = setup();
  const variables: NodeFlow = { variables: () => ({ a: 1 }) };
  await advance({
    flow: [view, submit, variables, submit],
    frame: frame(1),
    ...test.args,
  });
  expect(test.onSubmit.mock.calls).toEqual([
    [{ values: {}, params: { p: 1 } }],
    [{ values: { a: 1 }, params: { p: 1 } }],
  ]);
  expect(test.sessions.at(-1)!.state).toEqual(state(frame(0)));
});

it("is rejected when a submit fails, keeping the state without calling the next ones", async () => {
  const test = setup();
  test.onSubmit
    .mockResolvedValueOnce()
    .mockRejectedValueOnce(new Error("failed"));
  const flow = [view, submit, submit, submit, view];
  await expect(
    advance({ flow, frame: frame(1), ...test.args }),
  ).rejects.toThrow("failed");
  expect(test.onSubmit).toHaveBeenCalledTimes(2);
  expect(test.sessions.at(-1)).toEqual({ state: state(frame(0)), pending: 0 });
});
