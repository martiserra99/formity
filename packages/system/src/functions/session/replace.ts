import type { OnSession } from "../../types/flow/handlers/loose";
import type { State } from "../../types/session/state";

type Args = {
  state: State;
  onSession: OnSession;
};

/**
 * Replaces the state of the session. The submits being awaited are kept.
 */
export function replace(args: Args): void {
  args.onSession((session) => ({ ...session, state: args.state }));
}
