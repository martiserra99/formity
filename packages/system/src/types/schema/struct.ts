import type { SubflowSchema } from "./schema";

export type Struct = ListStruct;

export type NodeStruct = LeafStruct | TreeStruct;

export type LeafStruct = StepStruct | ActionStruct | VariablesStruct;

export type StepStruct = ViewStruct | FormStruct;

export type ViewStruct = {
  type: "view";
};

export type FormStruct = {
  type: "form";
  fields: Record<string, unknown>;
};

export type ActionStruct = {
  type: "action";
  action: Record<string, unknown> | void;
};

export type VariablesStruct = {
  type: "variables";
  variables: Record<string, unknown>;
};

export type TreeStruct =
  | ListStruct
  | ConditionStruct
  | ChooseStruct
  | JumpStruct
  | LoopStruct
  | SubflowStruct;

export type ListStruct = NodeStruct[];

export type ConditionStruct = {
  type: "condition";
  then: ListStruct;
  else: ListStruct;
};

export type ChooseStruct = {
  type: "choose";
  branches: ListStruct[];
  default: ListStruct;
};

export type JumpStruct = {
  type: "jump";
  id: string;
  at: NodeStruct;
};

export type LoopStruct = {
  type: "loop";
  do: ListStruct;
};

export type SubflowStruct = {
  type: "subflow";
  subflow: SubflowSchema;
};
