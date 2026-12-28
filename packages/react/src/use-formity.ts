import type { Flow, FlowSchema, OnSubmit, State } from "@formity/system";

import type { WithData } from "./shared";

import { useState, useCallback } from "react";

import * as system from "@formity/system";

type Args<T extends FlowSchema> = {
  flow: Flow<T>;
  initialState?: State;
  onSubmit?: OnSubmit<T>;
} & WithData<T>;

/**
 * Runs a multi-step form and returns the rendered output for the current step.
 *
 * @template T An object type extending `FlowSchema` with the following properties:
 * - `render` - the type of the rendered output for each step.
 * - `struct` — the structure of the multi-step form, including the values handled in each phase.
 * - `inputs` — additional values available across all steps of the multi-step form. Optional.
 * - `params` — the current values of the `params` prop. Optional.
 *
 * @param flow The structure and behavior of the multi-step form.
 * @param inputs Additional values available across all steps of the multi-step form. Optional if the schema does not declare them.
 * @param params Values available across the multi-step form, always the current ones. Optional if the schema does not declare them.
 * @param initialState The initial state to resume from, if any.
 * @param onSubmit Callback invoked with the output of each submit of the multi-step form. It is awaited before continuing.
 *
 * @throws If there is no step to display.
 */
export function useFormity<T extends FlowSchema>({
  flow,
  inputs = {} as NonNullable<T["inputs"]>,
  params = {} as NonNullable<T["params"]>,
  initialState = undefined,
  onSubmit = () => {},
}: Args<T>): T["render"] {
  const [session, setSession] = useState(() => {
    return system.start({ flow, inputs, params, initialState });
  });

  const next = useCallback(
    (fields: Record<string, unknown> = {}) => {
      return system.next({
        flow,
        session,
        fields,
        params,
        onSubmit,
        onSession: setSession,
      });
    },
    [flow, session, params, onSubmit],
  );

  const back = useCallback(
    (fields: Record<string, unknown> = {}) => {
      system.back({
        flow,
        session,
        fields,
        params,
        onSession: setSession,
      });
    },
    [flow, session, params],
  );

  const jump = useCallback(
    (id: string, fields: Record<string, unknown> = {}) => {
      return system.jump({
        flow,
        session,
        id,
        fields,
        params,
        onSubmit,
        onSession: setSession,
      });
    },
    [flow, session, params, onSubmit],
  );

  const restart = useCallback(() => {
    system.restart({
      flow,
      inputs,
      params,
      onSession: setSession,
    });
  }, [flow, inputs, params]);

  const capture = useCallback(
    (fields: Record<string, unknown> = {}) => {
      return system.capture({ flow, session, fields, params });
    },
    [flow, session, params],
  );

  const replace = useCallback((state: State) => {
    system.replace({ state, onSession: setSession });
  }, []);

  return system.render({
    flow,
    session,
    params,
    next,
    back,
    jump,
    restart,
    capture,
    replace,
  });
}
