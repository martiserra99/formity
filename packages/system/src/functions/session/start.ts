import type { Flow } from "../../types/flow/loose";
import type { State } from "../../types/state";
import type { Session } from "../../types/session";
import type { Stash } from "../../types/state/stash";

import * as tree from "../flow/tree";
import * as action from "../flow/leaf/action";

import { firstWalk } from "../walk";

type Args = {
  flow: Flow;
  values: Record<string, unknown>;
  params: Record<string, unknown>;
  initialState?: State;
};

/**
 * Returns the initial session of the flow, which resumes from the initial state
 * if there is one.
 */
export function start(args: Args): Session {
  if (args.initialState) {
    return { state: args.initialState, pending: 0 };
  }
  return { state: startState(args), pending: 0 };
}

function startState(args: Args): State {
  const frame = firstWalk(args.flow, args.values, args.params);
  const stash: Stash = { type: "list", list: {} };
  if (!frame) {
    return { stack: [], stash };
  }
  if (action.is(tree.find(args.flow, frame.path))) {
    throw new Error("There cannot be an action before the first step");
  }
  return { stack: [frame], stash };
}
