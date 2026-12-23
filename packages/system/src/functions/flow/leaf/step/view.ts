import type { NodeFlow, ViewFlow } from "../../../../types/flow/loose";

export function is(flow: NodeFlow): flow is ViewFlow {
  return "view" in flow;
}
