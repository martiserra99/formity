import { beforeEach, expect, it } from "vitest";

import type { OnSession } from "../../types/flow/handlers/loose";
import type { Session } from "../../types/session/session";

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

it("counts the submits as pending until they finish", async () => {
  const finish: (() => void)[] = [];
  const onSubmit = () => new Promise<void>((resolve) => finish.push(resolve));
  const first = run({ output: {}, onSubmit, onSession });
  const second = run({ output: {}, onSubmit, onSession });
  expect(session.pending).toBe(2);
  finish[0]!();
  await first;
  expect(session.pending).toBe(1);
  finish[1]!();
  await second;
  expect(session.pending).toBe(0);
});

it("is rejected and stops counting the submit when it fails", async () => {
  const onSubmit = () => Promise.reject(new Error("failed"));
  await expect(run({ output: {}, onSubmit, onSession })).rejects.toThrow(
    "failed",
  );
  expect(session.pending).toBe(0);
});
