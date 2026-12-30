import type { NodeFlow, ActionFlow } from "../../../types/flow/loose";

export function is(flow: NodeFlow): flow is ActionFlow {
  return "action" in flow;
}
