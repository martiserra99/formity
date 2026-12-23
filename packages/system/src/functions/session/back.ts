import type { Flow } from "../../types/flow/loose";
import type { OnSession } from "../../types/flow/handlers/loose";
import type { Session } from "../../types/session/session";

import { capture } from "./capture";
import { replace } from "./replace";

type Args = {
  flow: Flow;
  session: Session;
  fields: Record<string, unknown>;
  params: Record<string, unknown>;
  onSession: OnSession;
};

/**
 * Goes back to the previous step. If there is none, the state stays at the
 * current step.
 */
export function back(args: Args): void {
  const state = capture(args);
  let stack = state.stack;
  if (stack.length > 1) {
    stack = stack.slice(0, -1);
  }
  replace({ state: { stack, stash: state.stash }, onSession: args.onSession });
}
