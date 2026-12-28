import type { Flow, ViewFlow, FormFlow } from "../../types/flow/loose";
import type { Session } from "../../types/session/session";
import type { Frame } from "../../types/session/frame";
import type {
  Next,
  Back,
  Jump,
  Restart,
  Capture,
  Replace,
} from "../../types/flow/controls";

import * as tree from "../flow/tree";
import * as view from "../flow/leaf/step/view";
import * as form from "../flow/leaf/step/form";
import * as stash from "../stash";

type Args = {
  flow: Flow;
  session: Session;
  params: Record<string, unknown>;
  next: Next<Record<string, unknown>>;
  back: Back<Record<string, unknown>>;
  jump: Jump<string, Record<string, unknown>>;
  restart: Restart;
  capture: Capture<Record<string, unknown>>;
  replace: Replace;
};

export function render(args: Args): unknown {
  const frame = args.session.state.stack.at(-1);
  if (frame) {
    const nodeFlow = tree.find(args.flow, frame.path);
    if (view.is(nodeFlow)) {
      return renderView(nodeFlow, frame, args);
    }
    if (form.is(nodeFlow)) {
      return renderForm(nodeFlow, frame, args);
    }
  }
  throw new Error("There is no step to display");
}

/**
 * A view has no fields, so its controls ignore any other argument. Otherwise, with
 * `onClick={next}` the event would be taken as the fields.
 */
function renderView(step: ViewFlow, frame: Frame, args: Args): unknown {
  return step.view({
    values: frame.values,
    params: args.params,
    pending: args.session.pending > 0,
    next: () => args.next({}),
    back: () => args.back({}),
    jump: (id) => args.jump(id, {}),
    restart: args.restart,
    capture: () => args.capture({}),
    replace: args.replace,
  });
}

function renderForm(step: FormFlow, frame: Frame, args: Args): unknown {
  const fields = Object.fromEntries(
    Object.entries(step.form.fields(frame.values, args.params)).map(
      ([name, [value, keys]]) => [
        name,
        stash.get(args.session.state.stash, frame.path, name, keys, value),
      ],
    ),
  );
  return step.form.render({
    fields,
    values: frame.values,
    params: args.params,
    pending: args.session.pending > 0,
    next: args.next,
    back: args.back,
    jump: args.jump,
    restart: args.restart,
    capture: args.capture,
    replace: args.replace,
  });
}
