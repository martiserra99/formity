import type { ListStruct, NodeStruct } from "./struct";
import type { SubflowSchema } from "./schema";

export type View = {
  type: "view";
};

export type Form<T extends Record<string, unknown>> = {
  type: "form";
  fields: T;
};

export type Action<T extends Record<string, unknown> | void> = {
  type: "action";
  action: T;
};

export type Variables<T extends Record<string, unknown>> = {
  type: "variables";
  variables: T;
};

export type Condition<T extends { then: ListStruct; else: ListStruct }> = {
  type: "condition";
  then: T["then"];
  else: T["else"];
};

export type Choose<T extends { branches: ListStruct[]; default: ListStruct }> =
  {
    type: "choose";
    branches: T["branches"];
    default: T["default"];
  };

export type Jump<T extends { id: string; at: NodeStruct }> = {
  type: "jump";
  id: T["id"];
  at: T["at"];
};

export type Loop<T extends ListStruct> = {
  type: "loop";
  do: T;
};

export type Subflow<T extends SubflowSchema> = {
  type: "subflow";
  subflow: T;
};
