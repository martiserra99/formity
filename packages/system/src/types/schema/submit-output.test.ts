import { describe, expectTypeOf, it } from "vitest";

import type * as s from "./s";
import type { Struct, NodeStruct } from "./struct";
import type { FlowSchema } from "./schema";

import type { SubmitOutput } from "./submit-output";

/*
 * These tests are checked by `pnpm typecheck`. At runtime they always pass.
 *
 * Each test declares a struct with the `s` types and checks the output that
 * `onSubmit` receives for it.
 */

/** The output of the submits of a struct. */
type OutputOf<T extends Struct> = SubmitOutput<{
  render: string;
  struct: T;
  inputs: {};
  params: {};
}>;

/** A submit that returns `{ save: Name }`. */
type Save<Name extends string> = s.Submit<{ save: Name }>;

describe("the output of the submits", () => {
  it("is what the submit returns", () => {
    type Output = OutputOf<[s.Submit<{ create: string }>]>;

    expectTypeOf<Output>().toEqualTypeOf<{ create: string }>();
  });

  it("is the one of any submit when there are several", () => {
    type Output = OutputOf<[Save<"user">, s.View, Save<"team">]>;

    expectTypeOf<Output>().toEqualTypeOf<{ save: "user" } | { save: "team" }>();
  });

  it("is never when there are no submits", () => {
    type Output = OutputOf<
      [s.View, s.Form<{ name: string }>, s.Variables<{ age: number }>]
    >;

    expectTypeOf<Output>().toBeNever();
  });
});

describe("the output of the submits inside a tree", () => {
  it("list", () => {
    type Output = OutputOf<[[Save<"user">]]>;

    expectTypeOf<Output>().toEqualTypeOf<{ save: "user" }>();
  });

  it("condition", () => {
    type Output = OutputOf<
      [s.Condition<{ then: [Save<"user">]; else: [Save<"team">] }>]
    >;

    expectTypeOf<Output>().toEqualTypeOf<{ save: "user" } | { save: "team" }>();
  });

  it("choose", () => {
    type Output = OutputOf<
      [
        s.Choose<{
          branches: [[Save<"user">], [Save<"team">]];
          default: [Save<"guest">];
        }>,
      ]
    >;

    expectTypeOf<Output>().toEqualTypeOf<
      { save: "user" } | { save: "team" } | { save: "guest" }
    >();
  });

  it("jump", () => {
    type Output = OutputOf<[s.Jump<{ id: "save"; at: Save<"user"> }>]>;

    expectTypeOf<Output>().toEqualTypeOf<{ save: "user" }>();
  });

  it("loop", () => {
    type Output = OutputOf<[s.Loop<[Save<"user">]>]>;

    expectTypeOf<Output>().toEqualTypeOf<{ save: "user" }>();
  });

  it("subflow", () => {
    type Output = OutputOf<
      [
        s.Subflow<{
          render: string;
          struct: [Save<"user">];
          inputs: {};
          values: {};
          params: {};
        }>,
      ]
    >;

    expectTypeOf<Output>().toEqualTypeOf<{ save: "user" }>();
  });

  it("several trees, one inside another", () => {
    type Output = OutputOf<
      [s.Loop<[s.Condition<{ then: [[Save<"user">]]; else: [] }>]>]
    >;

    expectTypeOf<Output>().toEqualTypeOf<{ save: "user" }>();
  });

  it("is added to the one of the submits before the tree", () => {
    type Output = OutputOf<[Save<"user">, s.Loop<[Save<"team">]>]>;

    expectTypeOf<Output>().toEqualTypeOf<{ save: "user" } | { save: "team" }>();
  });
});

describe("structs that are not exact", () => {
  it("a list of unknown length adds nothing", () => {
    expectTypeOf<OutputOf<Save<"user">[]>>().toBeNever();
    expectTypeOf<SubmitOutput<FlowSchema>>().toBeNever();
  });

  it("a jump to an unknown node adds nothing", () => {
    type Output = OutputOf<[Save<"user">, s.Jump<{ id: "x"; at: NodeStruct }>]>;

    expectTypeOf<Output>().toEqualTypeOf<{ save: "user" }>();
  });
});
