import type { FlowSchema } from "../types/schema/schema";

import type { Flow } from "../types/flow/exact";
import type { Flow as LooseFlow } from "../types/flow/loose";

import type { OnSubmit, OnSession } from "../types/flow/handlers/exact";
import type { OnSubmit as LooseOnSubmit } from "../types/flow/handlers/loose";

import type { State } from "../types/session/state";
import type { Session } from "../types/session/session";

import type {
  Next,
  Back,
  Jump,
  Restart,
  Capture,
  Replace,
} from "../types/flow/controls";

import * as session from "./session";

/**
 * Returns the initial session of the flow, which resumes from `initialState` if
 * it is given, and otherwise begins at the first step.
 *
 * @throws If the flow begins with a submit and there is no `initialState`.
 */
export function start<T extends FlowSchema>(args: {
  flow: Flow<T>;
  inputs: NonNullable<T["inputs"]>;
  params: NonNullable<T["params"]>;
  initialState?: State;
}): Session {
  return session.start({
    flow: args.flow as LooseFlow,
    values: args.inputs,
    params: args.params,
    initialState: args.initialState,
  });
}

/**
 * Goes forward from the current step, awaiting the submits that are reached. If
 * the end of the flow is reached, the state stays at the current step.
 *
 * `onSession` is called with each update of the session, synchronously if there
 * are no submits to await. If a submit fails, the promise is rejected with its
 * error and the state stays at the current step, so going forward again calls
 * the submits from that step again. If another control is used until the promise
 * is settled, both continue from their own state and the last one to finish
 * decides the final one.
 */
export function next<T extends FlowSchema>(args: {
  flow: Flow<T>;
  session: Session;
  fields: Record<string, unknown>;
  params: NonNullable<T["params"]>;
  onSubmit: OnSubmit<T>;
  onSession: OnSession;
}): Promise<void> {
  return session.next({
    ...args,
    flow: args.flow as LooseFlow,
    onSubmit: args.onSubmit as LooseOnSubmit,
  });
}

/**
 * Goes back to the previous step. If there is none, the state stays at the
 * current step. It does not call any submit.
 */
export function back<T extends FlowSchema>(args: {
  flow: Flow<T>;
  session: Session;
  fields: Record<string, unknown>;
  params: NonNullable<T["params"]>;
  onSession: OnSession;
}): void {
  session.back({ ...args, flow: args.flow as LooseFlow });
}

/**
 * Goes from the current step to the jump with the given id, awaiting the submits
 * that are reached. If the end of the flow is reached, the state stays at the
 * current step.
 *
 * `onSession` is called with each update of the session, synchronously if there
 * are no submits to await. If a submit fails, the promise is rejected with its
 * error and the state stays at the current step, so going forward again calls
 * the submits from that step again. If another control is used until the promise
 * is settled, both continue from their own state and the last one to finish
 * decides the final one.
 */
export function jump<T extends FlowSchema>(args: {
  flow: Flow<T>;
  session: Session;
  id: string;
  fields: Record<string, unknown>;
  params: NonNullable<T["params"]>;
  onSubmit: OnSubmit<T>;
  onSession: OnSession;
}): Promise<void> {
  return session.jump({
    ...args,
    flow: args.flow as LooseFlow,
    onSubmit: args.onSubmit as LooseOnSubmit,
  });
}

/**
 * Replaces the current state with the one at the beginning of the flow. The
 * submits that are being awaited are not cancelled.
 *
 * @throws If the flow begins with a submit.
 */
export function restart<T extends FlowSchema>(args: {
  flow: Flow<T>;
  inputs: NonNullable<T["inputs"]>;
  params: NonNullable<T["params"]>;
  onSession: OnSession;
}): void {
  session.restart({
    flow: args.flow as LooseFlow,
    values: args.inputs,
    params: args.params,
    onSession: args.onSession,
  });
}

/**
 * Returns a new state with the field values of the current form updated.
 *
 * @throws If there is no current step.
 */
export function capture<T extends FlowSchema>(args: {
  flow: Flow<T>;
  session: Session;
  fields: Record<string, unknown>;
  params: NonNullable<T["params"]>;
}): State {
  return session.capture({ ...args, flow: args.flow as LooseFlow });
}

/**
 * Replaces the current state with the given one. The submits that are being
 * awaited are not cancelled.
 */
export function replace(args: { state: State; onSession: OnSession }): void {
  session.replace(args);
}

/**
 * Returns the rendered output of the current step.
 *
 * @throws If there is no step to display.
 */
export function render<T extends FlowSchema>(args: {
  flow: Flow<T>;
  session: Session;
  params: NonNullable<T["params"]>;
  next: Next<Record<string, unknown>>;
  back: Back<Record<string, unknown>>;
  jump: Jump<string, Record<string, unknown>>;
  restart: Restart;
  capture: Capture<Record<string, unknown>>;
  replace: Replace;
}): T["render"] {
  return session.render({
    ...args,
    flow: args.flow as LooseFlow,
  }) as T["render"];
}
