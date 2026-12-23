import type { Struct } from "./struct";

export type FlowSchema<T = unknown> = {
  render: T;
  struct: Struct;
  inputs?: Record<string, unknown>;
  params?: Record<string, unknown>;
};

export type SubflowSchema<T = unknown> = {
  render: T;
  struct: Struct;
  inputs?: Record<string, unknown>;
  values?: Record<string, unknown>;
  params?: Record<string, unknown>;
};
