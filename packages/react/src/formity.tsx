import type { ReactNode } from "react";

import type { Flow, FlowSchema, OnSubmit, State } from "@formity/system";

import type { WithData } from "./shared";

import { useFormity } from "./use-formity";

type Props<T extends FlowSchema<ReactNode>> = {
  flow: Flow<T>;
  initialState?: State;
  onSubmit?: OnSubmit<T>;
} & WithData<T>;

export function Formity<T extends FlowSchema<ReactNode>>(props: Props<T>) {
  return useFormity<T>(props);
}
