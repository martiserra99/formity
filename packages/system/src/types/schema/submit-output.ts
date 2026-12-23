import type { FlowSchema } from "./schema";

import type {
  ListStruct,
  NodeStruct,
  TreeStruct,
  SubmitStruct,
  ConditionStruct,
  ChooseStruct,
  JumpStruct,
  LoopStruct,
  SubflowStruct,
} from "./struct";

/**
 * Output of the submits of a multi-step form, which is what `onSubmit` receives.
 * It is the union of what every submit returns.
 *
 * @template T An object type extending `FlowSchema`.
 */
export type SubmitOutput<T extends FlowSchema> = ListData<T["struct"], never>;

/*
 * How the types below work
 *
 * Each `…Data` type receives:
 * - `Struct`: the struct to walk.
 * - `Output`: the output collected so far.
 *
 * Each `…Data` type returns:
 * - That output, plus the output of the submits inside the struct.
 *
 * `SubmitOutput` starts with `never`, which means that nothing has been collected yet.
 */

type NodeData<Struct extends NodeStruct, Output> = Struct extends SubmitStruct
  ? SubmitData<Struct, Output>
  : Struct extends TreeStruct
    ? TreeData<Struct, Output>
    : Output;

type SubmitData<Struct extends SubmitStruct, Output> =
  Output | Struct["submit"];

type TreeData<Struct extends TreeStruct, Output> = Struct extends ListStruct
  ? ListData<Struct, Output>
  : Struct extends ConditionStruct
    ? ConditionData<Struct, Output>
    : Struct extends ChooseStruct
      ? ChooseData<Struct, Output>
      : Struct extends JumpStruct
        ? JumpData<Struct, Output>
        : Struct extends LoopStruct
          ? LoopData<Struct, Output>
          : Struct extends SubflowStruct
            ? SubflowData<Struct, Output>
            : never;

/*
 * About `Struct extends [infer Leader, ...infer Others]`:
 * - It is false when the list is empty.
 * - It is also false when the list is not exact.
 */
type ListData<Struct extends ListStruct, Output> = Struct extends [
  infer Leader extends NodeStruct,
  ...infer Others extends ListStruct,
]
  ? ListData<Others, NodeData<Leader, Output>>
  : Output;

type ConditionData<Struct extends ConditionStruct, Output> = BranchesData<
  [Struct["then"], Struct["else"]],
  Output
>;

type ChooseData<Struct extends ChooseStruct, Output> = BranchesData<
  [...Struct["branches"], Struct["default"]],
  Output
>;

/*
 * About `NodeStruct extends Struct["at"]`:
 * - It is true when the struct is not exact. Then the node adds nothing.
 * - Without it, the type would never end: its node could be a jump again, and so on.
 * - Lists do not need it because a list that is not exact is treated as empty.
 */
type JumpData<
  Struct extends JumpStruct,
  Output,
> = NodeStruct extends Struct["at"] ? Output : NodeData<Struct["at"], Output>;

type LoopData<Struct extends LoopStruct, Output> = ListData<
  Struct["do"],
  Output
>;

type SubflowData<Struct extends SubflowStruct, Output> = ListData<
  Struct["subflow"]["struct"],
  Output
>;

type BranchesData<Struct extends ListStruct[], Output> = Struct extends [
  infer Leader extends ListStruct,
  ...infer Others extends ListStruct[],
]
  ? BranchesData<Others, ListData<Leader, Output>>
  : Output;
