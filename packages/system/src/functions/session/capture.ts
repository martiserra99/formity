import type { Flow, FormFlow } from "../../types/flow/loose";
import type { State } from "../../types/session/state";
import type { Session } from "../../types/session/session";
import type { Frame } from "../../types/session/frame";

import * as tree from "../flow/tree";
import * as view from "../flow/leaf/step/view";
import * as form from "../flow/leaf/step/form";
import * as stash from "../stash";

type Args = {
  flow: Flow;
  session: Session;
  fields: Record<string, unknown>;
  params: Record<string, unknown>;
};

export function capture(args: Args): State {
  const frame = args.session.state.stack.at(-1);
  if (frame) {
    const nodeFlow = tree.find(args.flow, frame.path);
    if (view.is(nodeFlow)) {
      return args.session.state;
    }
    if (form.is(nodeFlow)) {
      return captureForm(nodeFlow, frame, args);
    }
  }
  throw new Error("There is no current step to capture");
}

function captureForm(step: FormFlow, frame: Frame, args: Args): State {
  const fields = step.form.fields(frame.values, args.params);
  let current = args.session.state.stash;
  for (const [name, value] of Object.entries(args.fields)) {
    if (Object.hasOwn(fields, name)) {
      const [, keys] = fields[name]!;
      current = stash.set(current, frame.path, name, keys, value);
    }
  }
  return { stack: args.session.state.stack, stash: current };
}
