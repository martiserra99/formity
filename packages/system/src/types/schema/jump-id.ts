import type {
  NodeStruct,
  ListStruct,
  ConditionStruct,
  ChooseStruct,
  JumpStruct,
  LoopStruct,
  SubflowStruct,
} from "./struct";

/**
 * Ids of all the jumps that are inside a node.
 * It is `never` when there are none.
 */
export type JumpId<Struct extends NodeStruct> = Struct extends ListStruct
  ? ListJumpId<Struct>
  : Struct extends ConditionStruct
    ? ConditionJumpId<Struct>
    : Struct extends ChooseStruct
      ? ChooseJumpId<Struct>
      : Struct extends JumpStruct
        ? JumpJumpId<Struct>
        : Struct extends LoopStruct
          ? LoopJumpId<Struct>
          : Struct extends SubflowStruct
            ? SubflowJumpId<Struct>
            : never;

/*
 * About `List extends [infer Leader, ...infer Others]`:
 * - It is false when the list is empty.
 * - It is also false when the list is not exact.
 */
type ListJumpId<Struct extends ListStruct> = Struct extends [
  infer Leader extends NodeStruct,
  ...infer Others extends ListStruct,
]
  ? JumpId<Leader> | ListJumpId<Others>
  : never;

type ConditionJumpId<Struct extends ConditionStruct> = BranchesJumpId<
  [Struct["then"], Struct["else"]]
>;

type ChooseJumpId<Choose extends ChooseStruct> = BranchesJumpId<
  [...Choose["branches"], Choose["default"]]
>;

/*
 * About `NodeStruct extends Jump["at"]`:
 * - It is true when the struct is not exact. Then only its id is returned.
 * - Without it, the type would never end: its node could be a jump again, and so on.
 * - Lists do not need it because a list that is not exact is treated as empty.
 */
type JumpJumpId<Struct extends JumpStruct> = NodeStruct extends Struct["at"]
  ? Struct["id"]
  : Struct["id"] | JumpId<Struct["at"]>;

type LoopJumpId<Struct extends LoopStruct> = ListJumpId<Struct["do"]>;

type SubflowJumpId<Struct extends SubflowStruct> = ListJumpId<
  Struct["subflow"]["struct"]
>;

type BranchesJumpId<Struct extends ListStruct[]> = Struct extends [
  infer Leader extends ListStruct,
  ...infer Others extends ListStruct[],
]
  ? ListJumpId<Leader> | BranchesJumpId<Others>
  : never;
