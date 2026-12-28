import type { Next, Back, Jump, Restart, Capture, Replace } from "./controls";

export type Flow<T = unknown> = ListFlow<T>;

export type NodeFlow<T = unknown> = LeafFlow<T> | TreeFlow<T>;

export type LeafFlow<T = unknown> = StepFlow<T> | SubmitFlow | VariablesFlow;

export type StepFlow<T = unknown> = ViewFlow<T> | FormFlow<T>;

export type ViewFlow<T = unknown> = {
  view: (args: {
    values: Record<string, unknown>;
    params: Record<string, unknown>;
    pending: boolean;
    next: Next;
    back: Back;
    jump: Jump<string>;
    restart: Restart;
    capture: Capture;
    replace: Replace;
  }) => T;
};

export type FormFlow<T = unknown> = {
  form: {
    fields: (
      values: Record<string, unknown>,
      params: Record<string, unknown>,
    ) => Record<string, [unknown, PropertyKey[]]>;
    render: (args: {
      fields: Record<string, unknown>;
      values: Record<string, unknown>;
      params: Record<string, unknown>;
      pending: boolean;
      next: Next<Record<string, unknown>>;
      back: Back<Record<string, unknown>>;
      jump: Jump<string, Record<string, unknown>>;
      restart: Restart;
      capture: Capture<Record<string, unknown>>;
      replace: Replace;
    }) => T;
  };
};

export type SubmitFlow = {
  submit: (
    values: Record<string, unknown>,
    params: Record<string, unknown>,
  ) => Record<string, unknown>;
};

export type VariablesFlow = {
  variables: (
    values: Record<string, unknown>,
    params: Record<string, unknown>,
  ) => Record<string, unknown>;
};

export type TreeFlow<T = unknown> =
  | ListFlow<T>
  | ConditionFlow<T>
  | ChooseFlow<T>
  | JumpFlow<T>
  | LoopFlow<T>
  | SubflowFlow<T>;

export type ListFlow<T = unknown> = NodeFlow<T>[];

export type ConditionFlow<T = unknown> = {
  condition: {
    if: (
      values: Record<string, unknown>,
      params: Record<string, unknown>,
    ) => boolean;
    then: ListFlow<T>;
    else: ListFlow<T>;
  };
};

export type ChooseFlow<T = unknown> = {
  choose: {
    branches: {
      case: (
        values: Record<string, unknown>,
        params: Record<string, unknown>,
      ) => boolean;
      then: ListFlow<T>;
    }[];
    default: ListFlow<T>;
  };
};

export type JumpFlow<T = unknown> = {
  jump: {
    id: string;
    at: NodeFlow<T>;
  };
};

export type LoopFlow<T = unknown> = {
  loop: {
    while: (
      values: Record<string, unknown>,
      params: Record<string, unknown>,
    ) => boolean;
    do: ListFlow<T>;
  };
};

export type SubflowFlow<T = unknown> = {
  subflow: ListFlow<T>;
};
