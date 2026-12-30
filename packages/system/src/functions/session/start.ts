import type { Flow } from "../../types/flow/loose";
import type { State } from "../../types/state";
import type { Session } from "../../types/session";
import type { Stash } from "../../types/state/stash";

import * as tree from "../flow/tree";
import * as submit from "../flow/leaf/submit";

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
  if (submit.is(tree.find(args.flow, frame.path))) {
    throw new Error("A flow cannot begin with a submit");
  }
  return { stack: [frame], stash };
}
