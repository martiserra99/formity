import type { FlowSchema, SubflowSchema } from "../schema/schema";

import type {
  NodeStruct,
  LeafStruct,
  StepStruct,
  ViewStruct,
  FormStruct,
  ActionStruct,
  VariablesStruct,
  TreeStruct,
  ListStruct,
  ConditionStruct,
  ChooseStruct,
  JumpStruct,
  LoopStruct,
  SubflowStruct,
} from "../schema/struct";

import type { JumpId } from "../schema/jump-id";

import type { Next, Back, Jump, Restart, Capture, Replace } from "./controls";

/**
 * Structure and behavior of a multi-step form.
 *
 * @template T An object type extending `FlowSchema` with the following properties:
 * - `render` - the type of the rendered output for each step.
 * - `struct` — the structure of the multi-step form, including the values handled in each phase.
 * - `inputs` — values that have been provided with the `inputs` prop. Optional.
 * - `params` — the current values of the `params` prop. Optional.
 */
export type Flow<T extends FlowSchema> =
  JumpId<T["struct"]> extends infer JumpId extends string
    ? ListData<
        T["render"],
        T["struct"],
        NonNullable<T["inputs"]>,
        NonNullable<T["inputs"]>,
        NonNullable<T["params"]>,
        JumpId
      > extends [infer U, ...unknown[]]
      ? U
      : never
    : never;

/**
 * Defines the structure and behavior of a subflow.
 *
 * @template T An object type extending `SubflowSchema` with the following properties:
 * - `render` - the type of the rendered output for each step.
 * - `struct` — the structure of the subflow, including the values handled in each phase.
 * - `inputs` — values that have been provided with the `inputs` prop. Optional.
 * - `values` — values that the subflow needs from the flow it is used in. Optional.
 * - `params` — the current values of the `params` prop. Optional.
 */
export type Subflow<T extends SubflowSchema> =
  JumpId<T["struct"]> extends infer JumpId extends string
    ? ListData<
        T["render"],
        T["struct"],
        NonNullable<T["inputs"]>,
        NonNullable<T["values"]>,
        NonNullable<T["params"]>,
        JumpId
      > extends [infer U, ...unknown[]]
      ? U
      : never
    : never;

/*
 * How the types below work
 *
 * Each `…Data` type receives:
 * - `Render`: what the steps render.
 * - `Struct`: the struct of the element.
 * - `Inputs`: the inputs.
 * - `Values`: the values that the element can use.
 * - `Params`: the params.
 * - `JumpId`: the ids of all the jumps. A step can jump to any of them.
 * - `Jumpable`: whether a jump has been found in the scope before the element.
 *
 * Each `…Data` type returns:
 * - The type of the element in the flow.
 * - The values that the next element can use.
 * - `Jumpable`: whether a jump has been found in the scope up to the element, including it.
 *
 * Scope:
 * - A scope is a list that does not receive `Jumpable`, so it starts at `false`.
 * - So what a scope returns is whether there is a jump inside it.
 * - An element that contains scopes reads this to know whether it contains a jump.
 *
 * Why `Jumpable` exists:
 * - A step can jump to a jump, skipping everything that comes before it.
 * - So once a jump is found, the values from before it cannot be used: only the inputs.
 */

type NodeData<
  Render,
  Struct extends NodeStruct,
  Inputs extends Record<string, unknown>,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> = Struct extends LeafStruct
  ? LeafData<Render, Struct, Values, Params, JumpId, Jumpable>
  : Struct extends TreeStruct
    ? TreeData<Render, Struct, Inputs, Values, Params, JumpId, Jumpable>
    : never;

type LeafData<
  Render,
  Struct extends NodeStruct,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> = Struct extends StepStruct
  ? StepData<Render, Struct, Values, Params, JumpId, Jumpable>
  : Struct extends ActionStruct
    ? ActionData<Struct, Values, Params, Jumpable>
    : Struct extends VariablesStruct
      ? VariablesData<Struct, Values, Params, Jumpable>
      : never;

type StepData<
  Render,
  Struct extends StepStruct,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> = Struct extends ViewStruct
  ? ViewData<Render, Values, Params, JumpId, Jumpable>
  : Struct extends FormStruct
    ? FormData<Render, Struct, Values, Params, JumpId, Jumpable>
    : never;

type ViewData<
  Render,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> = [
  {
    view: (args: {
      values: Values;
      params: Params;
      pending: boolean;
      next: Next;
      back: Back;
      jump: Jump<JumpId>;
      restart: Restart;
      capture: Capture;
      replace: Replace;
    }) => Render;
  },
  Values,
  Jumpable,
];

type FormData<
  Render,
  Struct extends FormStruct,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> = [
  {
    form: {
      fields: (
        values: Values,
        params: Params,
      ) => {
        [K in keyof Struct["fields"]]: [Struct["fields"][K], PropertyKey[]];
      };
      render: (args: {
        fields: Struct["fields"];
        values: Values;
        params: Params;
        pending: boolean;
        next: Next<Struct["fields"]>;
        back: Back<Struct["fields"]>;
        jump: Jump<JumpId, Struct["fields"]>;
        restart: Restart;
        capture: Capture<Struct["fields"]>;
        replace: Replace;
      }) => Render;
    };
  },
  Join<Values, Struct["fields"]>,
  Jumpable,
];

type ActionData<
  Struct extends ActionStruct,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  Jumpable extends boolean = false,
> = [
  {
    action: (
      values: Values,
      params: Params,
    ) => Struct["action"] | Promise<Struct["action"]>;
  },
  Struct["action"] extends Record<string, unknown>
    ? Join<Values, Struct["action"]>
    : Values,
  Jumpable,
];

type VariablesData<
  Struct extends VariablesStruct,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  Jumpable extends boolean = false,
> = [
  {
    variables: (values: Values, params: Params) => Struct["variables"];
  },
  Join<Values, Struct["variables"]>,
  Jumpable,
];

type TreeData<
  Render,
  Struct extends TreeStruct,
  Inputs extends Record<string, unknown>,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> = Struct extends ListStruct
  ? ListData<Render, Struct, Inputs, Values, Params, JumpId, Jumpable>
  : Struct extends ConditionStruct
    ? ConditionData<Render, Struct, Inputs, Values, Params, JumpId, Jumpable>
    : Struct extends ChooseStruct
      ? ChooseData<Render, Struct, Inputs, Values, Params, JumpId, Jumpable>
      : Struct extends JumpStruct
        ? JumpData<Render, Struct, Inputs, Params, JumpId>
        : Struct extends LoopStruct
          ? LoopData<Render, Struct, Inputs, Values, Params, JumpId, Jumpable>
          : Struct extends SubflowStruct
            ? SubflowData<Render, Struct, Inputs, Values, Params, Jumpable>
            : never;

/*
 * About `Struct extends [infer Leader, ...infer Others]`:
 * - It is false when the list is empty.
 * - It is also false when the list is not exact.
 */
type ListData<
  Render,
  Struct extends ListStruct,
  Inputs extends Record<string, unknown>,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> = Struct extends [
  infer Leader extends NodeStruct,
  ...infer Others extends ListStruct,
]
  ? NodeData<Render, Leader, Inputs, Values, Params, JumpId, Jumpable> extends [
      infer Leader,
      infer Values extends Record<string, unknown>,
      infer Jumpable extends boolean,
    ]
    ? ListData<
        Render,
        Others,
        Inputs,
        Values,
        Params,
        JumpId,
        Jumpable
      > extends [infer Others extends unknown[], infer Values, infer Jumpable]
      ? [[Leader, ...Others], Values, Jumpable]
      : never
    : never
  : [[], Values, Jumpable];

type ConditionData<
  Render,
  Struct extends ConditionStruct,
  Inputs extends Record<string, unknown>,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> =
  ListData<Render, Struct["then"], Inputs, Values, Params, JumpId> extends [
    infer Then,
    unknown,
    infer ThenJumpable,
  ]
    ? ListData<Render, Struct["else"], Inputs, Values, Params, JumpId> extends [
        infer Else,
        unknown,
        infer ElseJumpable,
      ]
      ? [
          {
            condition: {
              if: (values: Values, params: Params) => boolean;
              then: Then;
              else: Else;
            };
          },
          true extends ThenJumpable | ElseJumpable ? Inputs : Values,
          true extends ThenJumpable | ElseJumpable ? true : Jumpable,
        ]
      : never
    : never;

type ChooseData<
  Render,
  Struct extends ChooseStruct,
  Inputs extends Record<string, unknown>,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> =
  ChooseBranchesData<
    Render,
    Struct["branches"],
    Inputs,
    Values,
    Params,
    JumpId
  > extends [infer Branches, infer BranchesJumpable]
    ? ListData<
        Render,
        Struct["default"],
        Inputs,
        Values,
        Params,
        JumpId
      > extends [infer Default, unknown, infer DefaultJumpable]
      ? [
          {
            choose: {
              branches: Branches;
              default: Default;
            };
          },
          true extends BranchesJumpable | DefaultJumpable ? Inputs : Values,
          true extends BranchesJumpable | DefaultJumpable ? true : Jumpable,
        ]
      : never
    : never;

type ChooseBranchesData<
  Render,
  Struct extends ListStruct[],
  Inputs extends Record<string, unknown>,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
> = Struct extends [
  infer Leader extends ListStruct,
  ...infer Others extends ListStruct[],
]
  ? ListData<Render, Leader, Inputs, Values, Params, JumpId> extends [
      infer Leader,
      unknown,
      infer LeaderJumpable,
    ]
    ? ChooseBranchesData<
        Render,
        Others,
        Inputs,
        Values,
        Params,
        JumpId
      > extends [infer Others extends unknown[], infer OthersJumpable]
      ? [
          [
            {
              case: (values: Values, params: Params) => boolean;
              then: Leader;
            },
            ...Others,
          ],
          true extends LeaderJumpable | OthersJumpable ? true : false,
        ]
      : never
    : never
  : [[], false];

/*
 * About `NodeStruct extends Struct["at"]`:
 * - It is true when the struct is not exact. Then no element is accepted.
 * - Without it, the type would never end: its element could be a jump again, and so on.
 * - Lists do not need it because a list that is not exact is typed as empty.
 */
type JumpData<
  Render,
  Struct extends JumpStruct,
  Inputs extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
> = NodeStruct extends Struct["at"]
  ? [
      {
        jump: {
          id: Struct["id"];
          at: never;
        };
      },
      Inputs,
      true,
    ]
  : NodeData<Render, Struct["at"], Inputs, Inputs, Params, JumpId> extends [
        infer At,
        infer Values,
        unknown,
      ]
    ? [
        {
          jump: {
            id: Struct["id"];
            at: At;
          };
        },
        Values,
        true,
      ]
    : never;

/*
 * Why the list is walked twice:
 * - A step can jump into the list, skipping everything before the loop.
 * - The list then runs again from the start, so `while` and all the elements of the list
 *   can be reached without the values from before the loop.
 * - So when the list contains a jump, it is walked again with only the inputs.
 */
type LoopData<
  Render,
  Struct extends LoopStruct,
  Inputs extends Record<string, unknown>,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  JumpId extends string,
  Jumpable extends boolean = false,
> =
  ListData<Render, Struct["do"], Inputs, Values, Params, JumpId> extends [
    infer Do,
    unknown,
    infer DoJumpable,
  ]
    ? DoJumpable extends true
      ? ListData<Render, Struct["do"], Inputs, Inputs, Params, JumpId> extends [
          infer Do,
          ...unknown[],
        ]
        ? [
            {
              loop: {
                while: (values: Inputs, params: Params) => boolean;
                do: Do;
              };
            },
            Inputs,
            true,
          ]
        : never
      : [
          {
            loop: {
              while: (values: Values, params: Params) => boolean;
              do: Do;
            };
          },
          Values,
          Jumpable,
        ]
    : never;

/*
 * The values after a subflow:
 * - With no jump inside: the values from before it, plus the ones it adds.
 * - With a jump inside: the inputs, plus the ones it adds after the jump.
 */
type SubflowData<
  Render,
  Struct extends SubflowStruct,
  Inputs extends Record<string, unknown>,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
  Jumpable extends boolean = false,
> =
  SubflowFits<Render, Struct["subflow"], Inputs, Values, Params> extends true
    ? JumpId<Struct["subflow"]["struct"]> extends infer JumpId extends string
      ? ListData<
          Struct["subflow"]["render"],
          Struct["subflow"]["struct"],
          NonNullable<Struct["subflow"]["inputs"]>,
          NonNullable<Struct["subflow"]["values"]>,
          NonNullable<Struct["subflow"]["params"]>,
          JumpId
        > extends [
          infer Subflow,
          infer SubflowValues extends Record<string, unknown>,
          infer SubflowJumpable,
        ]
        ? [
            { subflow: Subflow },
            Join<SubflowJumpable extends true ? Inputs : Values, SubflowValues>,
            SubflowJumpable extends true ? true : Jumpable,
          ]
        : never
      : never
    : [{ subflow: never }, Values, Jumpable];

/*
 * Tells whether a subflow can be used at a place of a flow:
 * - The flow can render what the subflow renders.
 * - The flow has the inputs, values and params that the subflow needs.
 */
type SubflowFits<
  Render,
  Schema extends SubflowSchema,
  Inputs extends Record<string, unknown>,
  Values extends Record<string, unknown>,
  Params extends Record<string, unknown>,
> = Schema["render"] extends Render
  ? Inputs extends NonNullable<Schema["inputs"]>
    ? Values extends NonNullable<Schema["values"]>
      ? Params extends NonNullable<Schema["params"]>
        ? true
        : false
      : false
    : false
  : false;

type Join<
  T extends Record<string, unknown>,
  U extends Record<string, unknown>,
> = Omit<T, keyof U> & U;
