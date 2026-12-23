import type { NodeFlow, SubmitFlow } from "../../../types/flow/loose";

export function is(flow: NodeFlow): flow is SubmitFlow {
  return "submit" in flow;
}
