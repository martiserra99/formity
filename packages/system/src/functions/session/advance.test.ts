import { expect, it, vi } from "vitest";

import type { ActionFlow, NodeFlow } from "../../types/flow/loose";
import type { OnSession } from "../../types/flow/handlers/loose";
import type { State } from "../../types/state";
import type { Session } from "../../types/session";
import type { Frame } from "../../types/state/frame";
import type { Stash } from "../../types/state/stash";

import { advance } from "./advance";

const view: NodeFlow = { view: () => null };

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
  const action = vi.fn<ActionFlow["action"]>();
  const args = {
    state: state(frame(0)),
    params: { p: 1 },
    onSession,
  };
  return { args, action, sessions };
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

it("awaits an action and continues to the next step", async () => {
  const test = setup();
  const action: NodeFlow = { action: test.action };
  await advance({ flow: [view, action, view], frame: frame(1), ...test.args });
  expect(test.sessions).toEqual([
    { state: state(frame(0)), pending: 0 },
    { state: state(frame(0)), pending: 1 },
    { state: state(frame(0)), pending: 0 },
    { state: state(frame(0), frame(2)), pending: 0 },
  ]);
});

it("awaits several actions in order, merging their results into the values", async () => {
  const test = setup();
  test.action
    .mockResolvedValueOnce({ a: 1, b: 1 })
    .mockReturnValueOnce({ b: 3 });
  const action: NodeFlow = { action: test.action };
  const variables: NodeFlow = { variables: ({ b }) => ({ c: b }) };
  await advance({
    flow: [view, action, variables, action, view],
    frame: frame(1, { a: 0 }),
    ...test.args,
  });
  expect(test.action.mock.calls).toEqual([
    [{ a: 0 }, { p: 1 }],
    [{ a: 1, b: 1, c: 1 }, { p: 1 }],
  ]);
  expect(test.sessions.at(-1)!.state).toEqual(
    state(frame(0), frame(4, { a: 1, b: 3, c: 1 })),
  );
});

it("uses the result of an action to choose the next step", async () => {
  const test = setup();
  test.action.mockResolvedValueOnce({ taken: true });
  const flow: NodeFlow[] = [
    view,
    { action: test.action },
    { condition: { if: ({ taken }) => !!taken, then: [view], else: [] } },
    view,
  ];
  await advance({ flow, frame: frame(1), ...test.args });
  expect(test.sessions.at(-1)!.state.stack.at(-1)).toEqual({
    path: [
      { type: "list", index: 2 },
      { type: "condition", branch: "then", index: 0 },
    ],
    values: { taken: true },
  });
});

it("stays at the current step when an action is followed by the end of the flow", async () => {
  const test = setup();
  await advance({
    flow: [view, { action: test.action }],
    frame: frame(1),
    ...test.args,
  });
  expect(test.action).toHaveBeenCalledTimes(1);
  expect(test.sessions.at(-1)!.state).toEqual(state(frame(0)));
});

it("is rejected when an action fails, keeping the state without calling the next ones", async () => {
  const test = setup();
  test.action
    .mockResolvedValueOnce({})
    .mockRejectedValueOnce(new Error("failed"));
  const action: NodeFlow = { action: test.action };
  await expect(
    advance({
      flow: [view, action, action, action, view],
      frame: frame(1),
      ...test.args,
    }),
  ).rejects.toThrow("failed");
  expect(test.action).toHaveBeenCalledTimes(2);
  expect(test.sessions.at(-1)).toEqual({ state: state(frame(0)), pending: 0 });
});
