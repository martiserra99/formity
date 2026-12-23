import type { Flow } from "../../types/flow/loose";
import type { OnSubmit, OnSession } from "../../types/flow/handlers/loose";
import type { State } from "../../types/session/state";
import type { Frame } from "../../types/session/frame";

import * as tree from "../flow/tree";
import * as submit from "../flow/leaf/submit";
import { nextWalk } from "../walk";
import { replace } from "./replace";
import { run } from "./run";

type Args = {
  flow: Flow;
  state: State;
  frame: Frame | null;
  params: Record<string, unknown>;
  onSubmit: OnSubmit;
  onSession: OnSession;
};

/**
 * Goes forward from the frame that has been reached, awaiting the submits one by
 * one until there is a step or the end of the flow. The state is notified before
 * each submit, so that the fields of the current step are not lost if it fails.
 */
export async function advance(args: Args): Promise<void> {
  let frame = args.frame;
  while (frame) {
    const nodeFlow = tree.find(args.flow, frame.path);
    if (!submit.is(nodeFlow)) {
      break;
    }
    replace({ state: args.state, onSession: args.onSession });
    await run({
      output: nodeFlow.submit(frame.values, args.params),
      onSubmit: args.onSubmit,
      onSession: args.onSession,
    });
    frame = nextWalk(args.flow, frame.path, frame.values, args.params);
  }
  replace({
    state: frame ? push(args.state, frame) : args.state,
    onSession: args.onSession,
  });
}

function push(state: State, frame: Frame): State {
  return { stack: [...state.stack, frame], stash: state.stash };
}
