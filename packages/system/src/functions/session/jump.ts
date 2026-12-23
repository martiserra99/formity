import type { Flow } from "../../types/flow/loose";
import type { OnSubmit, OnSession } from "../../types/flow/handlers/loose";
import type { Session } from "../../types/session/session";

import { targetWalk } from "../walk";
import { capture } from "./capture";
import { advance } from "./advance";

type Args = {
  flow: Flow;
  session: Session;
  id: string;
  fields: Record<string, unknown>;
  params: Record<string, unknown>;
  onSubmit: OnSubmit;
  onSession: OnSession;
};

/**
 * Goes from the current step to the jump with the given id, awaiting the
 * submits that are reached. If the end of the flow is reached, the state stays
 * at the current step.
 */
export async function jump(args: Args): Promise<void> {
  const state = capture(args);
  const step = state.stack.at(-1)!;
  const values = { ...step.values, ...args.fields };
  await advance({
    flow: args.flow,
    state,
    frame: targetWalk(args.flow, args.id, values, args.params),
    params: args.params,
    onSubmit: args.onSubmit,
    onSession: args.onSession,
  });
}
