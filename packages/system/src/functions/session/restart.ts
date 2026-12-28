import type { Flow } from "../../types/flow/loose";
import type { OnSession } from "../../types/flow/handlers/loose";

import { start } from "./start";
import { replace } from "./replace";

type Args = {
  flow: Flow;
  values: Record<string, unknown>;
  params: Record<string, unknown>;
  onSession: OnSession;
};

/**
 * Returns to the first step of the flow, with an empty stash. It does not take
 * into account the initial state that the flow may have resumed from.
 */
export function restart(args: Args): void {
  const session = start({
    flow: args.flow,
    values: args.values,
    params: args.params,
  });
  replace({ state: session.state, onSession: args.onSession });
}
