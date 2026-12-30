import { describe, expectTypeOf, it } from "vitest";

import type * as s from "../schema/s";
import type { Struct, NodeStruct } from "../schema/struct";
import type { FlowSchema } from "../schema/schema";
import type { Next, Back, Jump, Restart, Capture, Replace } from "./controls";

import type { Flow, Subflow } from "./exact";

/*
 * These tests are checked by `pnpm typecheck`. At runtime they always pass.
 *
 * Each test declares a struct with the `s` types and checks the type of the flow
 * that has to be written for it. `Example[1]` is the second node of the flow.
 */

type Inputs = { userId: string };

type Params = { lang: string };

/** The flow of a struct. All the flows have the same render, inputs and params. */
type FlowOf<T extends Struct> = Flow<{
  render: string;
  struct: T;
  inputs: Inputs;
  params: Params;
}>;

/** The values that a view receives: `{ view: ({ values }) => ... }`. */
type ViewValues<T> = T extends {
  view: (args: infer Args extends { values: unknown }) => unknown;
}
  ? Flat<Args["values"]>
  : never;

/** The values that a function receives: `if: (values) => ...`. */
type FunctionValues<T> = T extends (
  values: infer Values,
  params: Params,
) => unknown
  ? Flat<Values>
  : never;

/** Turns `{ a: 1 } & { b: 2 }` into `{ a: 1; b: 2 }`, so that it can be compared. */
type Flat<T> = { [K in keyof T]: T[K] };

describe("the type of each node", () => {
  it("view", () => {
    type Example = FlowOf<[s.View, s.Jump<{ id: "end"; at: s.View }>]>;

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      view: (args: {
        values: Inputs;
        params: Params;
        pending: boolean;
        next: Next;
        back: Back;
        jump: Jump<"end">;
        restart: Restart;
        capture: Capture;
        replace: Replace;
      }) => string;
    }>();
  });

  it("form", () => {
    type Example = FlowOf<
      [s.Form<{ name: string; age: number }>, s.Jump<{ id: "end"; at: s.View }>]
    >;

    type Fields = { name: string; age: number };

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      form: {
        fields: (
          values: Inputs,
          params: Params,
        ) => {
          name: [string, PropertyKey[]];
          age: [number, PropertyKey[]];
        };
        render: (args: {
          fields: Fields;
          values: Inputs;
          params: Params;
          pending: boolean;
          next: Next<Fields>;
          back: Back<Fields>;
          jump: Jump<"end", Fields>;
          restart: Restart;
          capture: Capture<Fields>;
          replace: Replace;
        }) => string;
      };
    }>();
  });

  it("action", () => {
    type Example = FlowOf<[s.Action<{ id: string }>]>;
    type NoResult = FlowOf<[s.Action<void>]>;

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      action: (
        values: Inputs,
        params: Params,
      ) => { id: string } | Promise<{ id: string }>;
    }>();
    expectTypeOf<NoResult[0]>().toEqualTypeOf<{
      action: (values: Inputs, params: Params) => void | Promise<void>;
    }>();
  });

  it("variables", () => {
    type Example = FlowOf<[s.Variables<{ age: number }>]>;

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      variables: (values: Inputs, params: Params) => { age: number };
    }>();
  });

  // The trees below contain `s.Variables<{ age: number }>`, which has this type.
  type AgeVariables = {
    variables: (values: Inputs, params: Params) => { age: number };
  };

  it("list", () => {
    type Example = FlowOf<[[s.Variables<{ age: number }>]]>;

    expectTypeOf<Example[0]>().toEqualTypeOf<[AgeVariables]>();
  });

  it("condition", () => {
    type Example = FlowOf<
      [s.Condition<{ then: [s.Variables<{ age: number }>]; else: [] }>]
    >;

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      condition: {
        if: (values: Inputs, params: Params) => boolean;
        then: [AgeVariables];
        else: [];
      };
    }>();
  });

  it("choose", () => {
    type Example = FlowOf<
      [
        s.Choose<{
          branches: [[s.Variables<{ age: number }>], []];
          default: [];
        }>,
      ]
    >;

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      choose: {
        branches: [
          {
            case: (values: Inputs, params: Params) => boolean;
            then: [AgeVariables];
          },
          {
            case: (values: Inputs, params: Params) => boolean;
            then: [];
          },
        ];
        default: [];
      };
    }>();
  });

  it("jump", () => {
    type Example = FlowOf<
      [s.Jump<{ id: "age"; at: s.Variables<{ age: number }> }>]
    >;

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      jump: { id: "age"; at: AgeVariables };
    }>();
  });

  it("loop", () => {
    type Example = FlowOf<[s.Loop<[s.Variables<{ age: number }>]>]>;

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      loop: {
        while: (values: Inputs, params: Params) => boolean;
        do: [AgeVariables];
      };
    }>();
  });

  it("subflow, which uses its own render, inputs, values, params and jumps", () => {
    type Example = FlowOf<
      [
        s.Subflow<{
          render: "subflow";
          struct: [s.View];
          inputs: {};
          values: { userId: string };
          params: {};
        }>,
        s.Jump<{ id: "end"; at: s.View }>,
      ]
    >;

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      subflow: [
        {
          view: (args: {
            values: { userId: string };
            params: {};
            pending: boolean;
            next: Next;
            back: Back;
            jump: Jump<never>;
            restart: Restart;
            capture: Capture;
            replace: Replace;
          }) => "subflow";
        },
      ];
    }>();
  });
});

describe("the values that a node receives", () => {
  it("are the inputs at the start", () => {
    type Example = FlowOf<[s.View]>;

    expectTypeOf<ViewValues<Example[0]>>().toEqualTypeOf<{ userId: string }>();
  });

  it("include the fields and variables from before", () => {
    type Example = FlowOf<
      [s.Form<{ name: string }>, s.Variables<{ age: number }>, s.View]
    >;

    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<{
      userId: string;
      name: string;
      age: number;
    }>();
  });

  it("include the ones from inside a list", () => {
    type Example = FlowOf<[[s.Form<{ name: string }>], s.View]>;

    expectTypeOf<ViewValues<Example[1]>>().toEqualTypeOf<{
      userId: string;
      name: string;
    }>();
  });

  it("have the last type when a name is repeated", () => {
    type VariablesLast = FlowOf<
      [s.Form<{ age: string }>, s.Variables<{ age: number }>, s.View]
    >;
    type FormLast = FlowOf<
      [s.Variables<{ age: number }>, s.Form<{ age: string }>, s.View]
    >;

    expectTypeOf<ViewValues<VariablesLast[2]>>().toEqualTypeOf<{
      userId: string;
      age: number;
    }>();
    expectTypeOf<ViewValues<FormLast[2]>>().toEqualTypeOf<{
      userId: string;
      age: string;
    }>();
  });

  it("include what actions return, which replaces the values with the same name", () => {
    type Example = FlowOf<
      [
        s.Form<{ age: string }>,
        s.Action<{ id: string; age: number }>,
        s.View,
        s.Action<void>,
        s.View,
      ]
    >;
    type Values = { userId: string; id: string; age: number };

    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<Values>();
    expectTypeOf<ViewValues<Example[4]>>().toEqualTypeOf<Values>();
  });

  it("condition: inside it they are the ones from before, and after it too", () => {
    type Example = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Condition<{
          then: [s.View, s.Form<{ age: number }>];
          else: [s.View, s.Form<{ email: string }>];
        }>,
        s.View,
      ]
    >;

    type Condition = Example[1]["condition"];
    type Before = { userId: string; name: string };

    expectTypeOf<FunctionValues<Condition["if"]>>().toEqualTypeOf<Before>();
    expectTypeOf<ViewValues<Condition["then"][0]>>().toEqualTypeOf<Before>();
    expectTypeOf<ViewValues<Condition["else"][0]>>().toEqualTypeOf<Before>();
    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<Before>();
  });

  it("choose: inside it they are the ones from before, and after it too", () => {
    type Example = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Choose<{
          branches: [[s.View, s.Form<{ age: number }>]];
          default: [s.View, s.Form<{ email: string }>];
        }>,
        s.View,
      ]
    >;

    type Choose = Example[1]["choose"];
    type Before = { userId: string; name: string };

    expectTypeOf<
      FunctionValues<Choose["branches"][0]["case"]>
    >().toEqualTypeOf<Before>();
    expectTypeOf<
      ViewValues<Choose["branches"][0]["then"][0]>
    >().toEqualTypeOf<Before>();
    expectTypeOf<ViewValues<Choose["default"][0]>>().toEqualTypeOf<Before>();
    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<Before>();
  });

  it("loop: inside it they are the ones from before, and after it too", () => {
    type Example = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Loop<[s.View, s.Form<{ age: number }>]>,
        s.View,
      ]
    >;

    type Loop = Example[1]["loop"];
    type Before = { userId: string; name: string };

    expectTypeOf<FunctionValues<Loop["while"]>>().toEqualTypeOf<Before>();
    expectTypeOf<ViewValues<Loop["do"][0]>>().toEqualTypeOf<Before>();
    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<Before>();
  });

  it("subflow: after it they also include the ones it adds", () => {
    type Example = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Subflow<{
          render: string;
          struct: [s.Form<{ age: number }>];
          inputs: {};
          values: {};
          params: {};
        }>,
        s.View,
      ]
    >;

    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<{
      userId: string;
      name: string;
      age: number;
    }>();
  });
});

/*
 * A step can go directly to a jump, skipping everything before it. So from a jump
 * on, `name` cannot be used in these tests: only the inputs are always there.
 */
describe("the values that a node receives when there is a jump", () => {
  it("are only the inputs inside the jump", () => {
    type Example = FlowOf<
      [s.Form<{ name: string }>, s.Jump<{ id: "end"; at: s.View }>]
    >;

    expectTypeOf<ViewValues<Example[1]["jump"]["at"]>>().toEqualTypeOf<{
      userId: string;
    }>();
  });

  it("are the inputs and the ones from the jump after it", () => {
    type Example = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Jump<{ id: "age"; at: s.Form<{ age: number }> }>,
        s.View,
      ]
    >;

    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<{
      userId: string;
      age: number;
    }>();
  });

  it("are only the inputs after a condition with a jump", () => {
    type InThen = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Condition<{ then: [s.Jump<{ id: "x"; at: s.View }>]; else: [] }>,
        s.View,
      ]
    >;
    type InElse = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Condition<{ then: []; else: [s.Jump<{ id: "x"; at: s.View }>] }>,
        s.View,
      ]
    >;

    expectTypeOf<ViewValues<InThen[2]>>().toEqualTypeOf<{ userId: string }>();
    expectTypeOf<ViewValues<InElse[2]>>().toEqualTypeOf<{ userId: string }>();
  });

  it("are only the inputs after a choose with a jump", () => {
    type InBranch = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Choose<{
          branches: [[], [s.Jump<{ id: "x"; at: s.View }>]];
          default: [];
        }>,
        s.View,
      ]
    >;
    type InDefault = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Choose<{
          branches: [[]];
          default: [s.Jump<{ id: "x"; at: s.View }>];
        }>,
        s.View,
      ]
    >;

    expectTypeOf<ViewValues<InBranch[2]>>().toEqualTypeOf<{ userId: string }>();
    expectTypeOf<ViewValues<InDefault[2]>>().toEqualTypeOf<{
      userId: string;
    }>();
  });

  it("are only the inputs in a loop with a jump, from its start, and after it", () => {
    type Example = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Loop<[s.View, s.Jump<{ id: "x"; at: s.View }>]>,
        s.View,
      ]
    >;

    type Loop = Example[1]["loop"];

    expectTypeOf<FunctionValues<Loop["while"]>>().toEqualTypeOf<{
      userId: string;
    }>();
    expectTypeOf<ViewValues<Loop["do"][0]>>().toEqualTypeOf<{
      userId: string;
    }>();
    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<{ userId: string }>();
  });

  it("are the inputs and the ones from the jump after a subflow with a jump", () => {
    type Example = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Subflow<{
          render: string;
          struct: [s.Jump<{ id: "age"; at: s.Form<{ age: number }> }>];
          inputs: {};
          values: { name: string };
          params: {};
        }>,
        s.View,
      ]
    >;

    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<{
      userId: string;
      age: number;
    }>();
  });

  it("are only the inputs of the subflow inside a jump of a subflow", () => {
    type Example = FlowOf<
      [
        s.Subflow<{
          render: string;
          struct: [s.Jump<{ id: "x"; at: s.View }>];
          inputs: {};
          values: { userId: string };
          params: {};
        }>,
      ]
    >;

    type Jump = Example[0]["subflow"][0]["jump"];

    expectTypeOf<ViewValues<Jump["at"]>>().toEqualTypeOf<{}>();
  });

  it("are only the inputs when the jump is inside several trees", () => {
    type Example = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Condition<{
          then: [
            s.Loop<
              [
                s.Choose<{
                  branches: [];
                  default: [
                    s.Condition<{
                      then: [
                        s.Subflow<{
                          render: string;
                          struct: [s.Jump<{ id: "x"; at: s.View }>];
                          inputs: {};
                          values: {};
                          params: {};
                        }>,
                      ];
                      else: [];
                    }>,
                  ];
                }>,
              ]
            >,
          ];
          else: [];
        }>,
        s.View,
      ]
    >;

    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<{ userId: string }>();
  });

  it("are only the inputs when there are nodes of any kind after the jump", () => {
    type Example = FlowOf<
      [
        s.Form<{ name: string }>,
        s.Condition<{
          then: [
            s.Jump<{ id: "x"; at: s.View }>,
            s.View,
            s.Form<{ age: number }>,
            s.Action<{ id: string }>,
            s.Variables<{ email: string }>,
            [],
            s.Condition<{ then: []; else: [] }>,
            s.Choose<{ branches: []; default: [] }>,
            s.Loop<[]>,
            s.Subflow<{
              render: string;
              struct: [];
              inputs: {};
              values: {};
              params: {};
            }>,
          ];
          else: [];
        }>,
        s.View,
      ]
    >;

    expectTypeOf<ViewValues<Example[2]>>().toEqualTypeOf<{ userId: string }>();
  });
});

describe("a subflow that needs something the flow does not have", () => {
  // The flow renders `string`, and it has `userId` as an input and `lang` as a param.

  it("cannot be written if it renders something else", () => {
    type Example = FlowOf<
      [
        s.Subflow<{
          render: number;
          struct: [s.View];
          inputs: {};
          values: {};
          params: {};
        }>,
      ]
    >;

    expectTypeOf<Example[0]>().toEqualTypeOf<{ subflow: never }>();
  });

  it("cannot be written if it needs other inputs", () => {
    type Example = FlowOf<
      [
        s.Subflow<{
          render: string;
          struct: [s.View];
          inputs: { other: string };
          values: {};
          params: {};
        }>,
      ]
    >;

    expectTypeOf<Example[0]>().toEqualTypeOf<{ subflow: never }>();
  });

  it("cannot be written if it needs other values", () => {
    type Example = FlowOf<
      [
        s.Subflow<{
          render: string;
          struct: [s.View];
          inputs: {};
          values: { other: string };
          params: {};
        }>,
      ]
    >;

    expectTypeOf<Example[0]>().toEqualTypeOf<{ subflow: never }>();
  });

  it("cannot be written if it needs other params", () => {
    type Example = FlowOf<
      [
        s.Subflow<{
          render: string;
          struct: [s.View];
          inputs: {};
          values: {};
          params: { other: string };
        }>,
      ]
    >;

    expectTypeOf<Example[0]>().toEqualTypeOf<{ subflow: never }>();
  });
});

describe("Subflow", () => {
  // A subflow that is used after a form with the `name`.
  type SubflowOf<T extends Struct> = Subflow<{
    render: string;
    struct: T;
    inputs: { userId: string };
    values: { userId: string; name: string };
    params: Params;
  }>;

  it("starts with its values", () => {
    type Example = SubflowOf<[s.View]>;

    expectTypeOf<ViewValues<Example[0]>>().toEqualTypeOf<{
      userId: string;
      name: string;
    }>();
  });

  it("only has its inputs inside a jump", () => {
    type Example = SubflowOf<[s.Jump<{ id: "x"; at: s.View }>]>;

    expectTypeOf<ViewValues<Example[0]["jump"]["at"]>>().toEqualTypeOf<{
      userId: string;
    }>();
  });
});

describe("structs that are not exact", () => {
  it("a list of unknown length is typed as empty", () => {
    expectTypeOf<FlowOf<s.View[]>>().toEqualTypeOf<[]>();
    expectTypeOf<Flow<FlowSchema>>().toEqualTypeOf<[]>();
  });

  it("a jump to an unknown node does not accept any", () => {
    type Example = FlowOf<[s.Jump<{ id: "x"; at: NodeStruct }>]>;

    expectTypeOf<Example[0]>().toEqualTypeOf<{
      jump: { id: "x"; at: never };
    }>();
  });
});

describe("schemas without inputs, values or params", () => {
  type Empty = { values: {}; params: {} };

  type ViewArgs<T> = T extends { view: (args: infer Args) => unknown }
    ? Args
    : never;

  it("have empty inputs and params in a flow", () => {
    type Example = Flow<{ render: string; struct: [s.View] }>;

    expectTypeOf<
      Pick<ViewArgs<Example[0]>, "values" | "params">
    >().toEqualTypeOf<Empty>();
  });

  it("have empty inputs and params in a subflow", () => {
    type Example = Subflow<{
      render: string;
      struct: [s.Jump<{ id: "x"; at: s.View }>];
      values: { userId: string };
    }>;

    expectTypeOf<
      Pick<ViewArgs<Example[0]["jump"]["at"]>, "values" | "params">
    >().toEqualTypeOf<Empty>();
  });

  it("can be used as a subflow of any flow", () => {
    type Example = FlowOf<
      [s.Subflow<{ render: string; struct: [s.View]; values: {} }>]
    >;

    expectTypeOf<
      Pick<ViewArgs<Example[0]["subflow"][0]>, "values" | "params">
    >().toEqualTypeOf<Empty>();
  });

  it("have empty values in a subflow", () => {
    type Example = Subflow<{ render: string; struct: [s.View] }>;

    expectTypeOf<
      Pick<ViewArgs<Example[0]>, "values" | "params">
    >().toEqualTypeOf<Empty>();
  });

  it("give the values of the subflow to the nodes after it", () => {
    type Example = FlowOf<
      [
        s.Subflow<{ render: string; struct: [s.Form<{ street: string }>] }>,
        s.View,
      ]
    >;

    expectTypeOf<ViewValues<Example[1]>>().toEqualTypeOf<{
      userId: string;
      street: string;
    }>();
  });

  it("are the same when the keys are declared as optional", () => {
    type Example = Flow<{
      render: string;
      struct: [s.View];
      inputs?: { name: string };
      params?: { lang: string };
    }>;
    type Nested = Subflow<{
      render: string;
      struct: [s.View];
      values?: { name: string };
    }>;

    expectTypeOf<
      Pick<ViewArgs<Example[0]>, "values" | "params">
    >().toEqualTypeOf<{
      values: { name: string };
      params: { lang: string };
    }>();
    expectTypeOf<ViewArgs<Nested[0]>["values"]>().toEqualTypeOf<{
      name: string;
    }>();
  });
});
