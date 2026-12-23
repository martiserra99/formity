import type { FlowSchema } from "@formity/system";

/** An object with the inputs and params, which are required if the schema declares them. */
export type WithData<T extends FlowSchema> = WithInputs<T> & WithParams<T>;

/** An object with the inputs, which are required if the schema declares them. */
type WithInputs<T extends FlowSchema> = "inputs" extends keyof T
  ? { inputs: NonNullable<T["inputs"]> }
  : { inputs?: NonNullable<T["inputs"]> };

/** An object with the params, which are required if the schema declares them. */
type WithParams<T extends FlowSchema> = "params" extends keyof T
  ? { params: NonNullable<T["params"]> }
  : { params?: NonNullable<T["params"]> };
