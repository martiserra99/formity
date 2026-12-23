import type { NodeFlow, VariablesFlow } from "../../../types/flow/loose";

export function is(flow: NodeFlow): flow is VariablesFlow {
  return "variables" in flow;
}
