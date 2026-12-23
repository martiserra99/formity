/**
 * Position within a composite element of a multi-step form.
 */
export type Position =
  | ListPosition
  | ConditionPosition
  | ChoosePosition
  | JumpPosition
  | LoopPosition
  | SubflowPosition;

/**
 * Position within a list.
 */
export type ListPosition = {
  type: "list";
  index: number;
};

/**
 * Position within a condition.
 */
export type ConditionPosition = {
  type: "condition";
  branch: "then" | "else";
  index: number;
};

/**
 * Position within a choose.
 */
export type ChoosePosition = {
  type: "choose";
  branch: number;
  index: number;
};

/**
 * Position within a jump.
 */
export type JumpPosition = {
  type: "jump";
};

/**
 * Position within a loop.
 */
export type LoopPosition = {
  type: "loop";
  index: number;
};

/**
 * Position within a subflow.
 */
export type SubflowPosition = {
  type: "subflow";
};
