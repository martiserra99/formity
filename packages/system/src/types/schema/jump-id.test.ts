import { describe, expectTypeOf, it } from "vitest";

import type * as s from "./s";
import type { Struct, NodeStruct } from "./struct";

import type { JumpId } from "./jump-id";

/*
 * These tests are checked by `pnpm typecheck`. At runtime they always pass.
 *
 * Each test declares a struct with the `s` types and checks the ids of the jumps
 * that are inside it.
 */

describe("the ids of the jumps", () => {
  it("is the id of a jump", () => {
    type Id = JumpId<[s.Jump<{ id: "name"; at: s.View }>]>;

    expectTypeOf<Id>().toEqualTypeOf<"name">();
  });

  it("is any of the ids when there are several jumps", () => {
    type Id = JumpId<
      [
        s.Jump<{ id: "name"; at: s.View }>,
        s.View,
        s.Jump<{ id: "age"; at: s.View }>,
      ]
    >;

    expectTypeOf<Id>().toEqualTypeOf<"name" | "age">();
  });

  it("is never when there are no jumps", () => {
    type Id = JumpId<
      [
        s.View,
        s.Form<{ name: string }>,
        s.Submit<{ create: string }>,
        s.Variables<{ age: number }>,
      ]
    >;

    expectTypeOf<Id>().toBeNever();
  });
});

describe("the ids of the jumps inside a tree", () => {
  it("list", () => {
    type Id = JumpId<[[s.Jump<{ id: "name"; at: s.View }>]]>;

    expectTypeOf<Id>().toEqualTypeOf<"name">();
  });

  it("condition", () => {
    type Id = JumpId<
      [
        s.Condition<{
          then: [s.Jump<{ id: "name"; at: s.View }>];
          else: [s.Jump<{ id: "age"; at: s.View }>];
        }>,
      ]
    >;

    expectTypeOf<Id>().toEqualTypeOf<"name" | "age">();
  });

  it("choose", () => {
    type Id = JumpId<
      [
        s.Choose<{
          branches: [
            [s.Jump<{ id: "name"; at: s.View }>],
            [s.Jump<{ id: "age"; at: s.View }>],
          ];
          default: [s.Jump<{ id: "email"; at: s.View }>];
        }>,
      ]
    >;

    expectTypeOf<Id>().toEqualTypeOf<"name" | "age" | "email">();
  });

  it("jump, which also has its own id", () => {
    type Id = JumpId<
      [s.Jump<{ id: "name"; at: s.Jump<{ id: "age"; at: s.View }> }>]
    >;

    expectTypeOf<Id>().toEqualTypeOf<"name" | "age">();
  });

  it("loop", () => {
    type Id = JumpId<[s.Loop<[s.Jump<{ id: "name"; at: s.View }>]>]>;

    expectTypeOf<Id>().toEqualTypeOf<"name">();
  });

  it("subflow", () => {
    type Id = JumpId<
      [
        s.Subflow<{
          render: string;
          struct: [s.Jump<{ id: "name"; at: s.View }>];
          inputs: {};
          values: {};
          params: {};
        }>,
      ]
    >;

    expectTypeOf<Id>().toEqualTypeOf<"name">();
  });

  it("several trees, one inside another", () => {
    type Id = JumpId<
      [
        s.Loop<
          [
            s.Condition<{
              then: [[s.Jump<{ id: "name"; at: s.View }>]];
              else: [];
            }>,
          ]
        >,
      ]
    >;

    expectTypeOf<Id>().toEqualTypeOf<"name">();
  });
});

describe("structs that are not exact", () => {
  it("a list of unknown length has no ids", () => {
    expectTypeOf<JumpId<s.Jump<{ id: "name"; at: s.View }>[]>>().toBeNever();
    expectTypeOf<JumpId<Struct>>().toBeNever();
  });

  it("a jump to an unknown node only has its own id", () => {
    type Id = JumpId<[s.Jump<{ id: "name"; at: NodeStruct }>]>;

    expectTypeOf<Id>().toEqualTypeOf<"name">();
  });
});
