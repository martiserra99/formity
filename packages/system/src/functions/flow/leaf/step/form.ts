import type { NodeFlow, FormFlow } from "../../../../types/flow/loose";

export function is(flow: NodeFlow): flow is FormFlow {
  return "form" in flow;
}
