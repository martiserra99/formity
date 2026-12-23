import type { NodeFlow, StepFlow } from "../../../../types/flow/loose";

import * as view from "./view";
import * as form from "./form";

export function is(flow: NodeFlow): flow is StepFlow {
  return view.is(flow) || form.is(flow);
}
