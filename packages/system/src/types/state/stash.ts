/**
 * Field values entered in the forms that are within a multi-step form.
 */
export type Stash = ListStash;

/**
 * Union of `TreeStash` and `FormStash`.
 */
export type NodeStash = TreeStash | FormStash;

/**
 * Field values entered in the forms that are within a tree.
 */
export type TreeStash =
  | ListStash
  | ConditionStash
  | ChooseStash
  | JumpStash
  | LoopStash
  | SubflowStash;

/**
 * Field values entered in the forms that are within a list.
 */
export type ListStash = {
  type: "list";
  list: { [index: number]: NodeStash };
};

/**
 * Field values entered in the forms that are within a condition.
 */
export type ConditionStash = {
  type: "condition";
  then: { [index: number]: NodeStash };
  else: { [index: number]: NodeStash };
};

/**
 * Field values entered in the forms that are within a choose.
 */
export type ChooseStash = {
  type: "choose";
  branches: { [index: number]: { [index: number]: NodeStash } };
  default: { [index: number]: NodeStash };
};

/**
 * Field values entered in the forms that are within a jump.
 */
export type JumpStash = {
  type: "jump";
  at: NodeStash | undefined;
};

/**
 * Field values entered in the forms that are within a loop.
 */
export type LoopStash = {
  type: "loop";
  do: { [index: number]: NodeStash };
};

/**
 * Field values entered in the forms that are within a subflow.
 */
export type SubflowStash = {
  type: "subflow";
  subflow: NodeStash | undefined;
};

/**
 * Field values entered in a form.
 */
export type FormStash = { [name: string]: FieldStash };

/**
 * Field values entered in a single form field.
 */
export type FieldStash = {
  self: { none: false; value: unknown } | { none: true };
  next: { [key: PropertyKey]: FieldStash };
};
