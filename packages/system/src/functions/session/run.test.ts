import { beforeEach, expect, it } from "vitest";

import type { OnSession } from "../../types/flow/handlers/loose";
import type { Session } from "../../types/session";

import { run } from "./run";

let session: Session;

const onSession: OnSession = (update) => {
  session = update(session);
};

beforeEach(() => {
  session = {
    state: { stack: [], stash: { type: "list", list: {} } },
    pending: 0,
  };
});

it("counts the actions as pending until they finish, returning their results", async () => {
  const finish: ((result: { a: number }) => void)[] = [];
  const action = () => {
    return new Promise<{ a: number }>((resolve) => {
      return finish.push(resolve);
    });
  };
  const first = run({ action, onSession });
  const second = run({ action, onSession });
  expect(session.pending).toBe(2);
  finish[0]!({ a: 1 });
  expect(await first).toEqual({ a: 1 });
  expect(session.pending).toBe(1);
  finish[1]!({ a: 2 });
  expect(await second).toEqual({ a: 2 });
  expect(session.pending).toBe(0);
});

it("is rejected and stops counting the action when it fails", async () => {
  const action = () => Promise.reject(new Error("failed"));
  await expect(run({ action, onSession })).rejects.toThrow("failed");
  expect(session.pending).toBe(0);
});

it("is rejected and stops counting the action when it throws synchronously", async () => {
  const action = () => {
    throw new Error("failed");
  };
  await expect(run({ action, onSession })).rejects.toThrow("failed");
  expect(session.pending).toBe(0);
});
