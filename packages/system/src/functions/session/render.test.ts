import { expect, it, vi } from "vitest";

import type { NodeFlow } from "../../types/flow/loose";
import type { Session } from "../../types/session/session";
import type { Stash } from "../../types/session/stash";

import { render } from "./render";

// The steps return what they receive, so that it can be checked.
const view: NodeFlow = { view: (args) => args };

const form: NodeFlow = {
  form: {
    fields: (values, params) => ({ name: [params.name, [String(values.id)]] }),
    render: (args) => args,
  },
};

const controls = {
  next: vi.fn(),
  back: vi.fn(),
  jump: vi.fn(),
  restart: vi.fn(),
  capture: vi.fn(),
  replace: vi.fn(),
};

const values = { id: "x" };
const params = { name: "default" };

const empty: Stash = { type: "list", list: {} };

const session = (stash: Stash, pending: number): Session => ({
  state: { stack: [{ path: [{ type: "list", index: 0 }], values }], stash },
  pending,
});

it("renders a view", () => {
  expect(
    render({ flow: [view], session: session(empty, 0), params, ...controls }),
  ).toMatchObject({ values, params, pending: false });
  expect(
    render({ flow: [view], session: session(empty, 1), params, ...controls }),
  ).toMatchObject({ pending: true });
});

it("gives controls to a view that ignore the event of `onClick={next}`", () => {
  const args = render({
    flow: [view],
    session: session(empty, 0),
    params,
    ...controls,
  }) as typeof controls;
  const event = { type: "click" };
  const state = { stack: [], stash: empty };
  controls.capture.mockReturnValueOnce(state);
  args.next(event);
  args.back(event);
  args.jump("x", event);
  expect(args.capture(event)).toBe(state);
  expect(args.restart).toBe(controls.restart);
  expect(args.replace).toBe(controls.replace);
  expect(controls.next).toHaveBeenCalledExactlyOnceWith({});
  expect(controls.back).toHaveBeenCalledExactlyOnceWith({});
  expect(controls.jump).toHaveBeenCalledExactlyOnceWith("x", {});
  expect(controls.capture).toHaveBeenCalledExactlyOnceWith({});
});

it("renders a form with the default values of its fields", () => {
  expect(
    render({ flow: [form], session: session(empty, 0), params, ...controls }),
  ).toEqual({
    fields: { name: "default" },
    values,
    params,
    pending: false,
    ...controls,
  });
  expect(
    render({ flow: [form], session: session(empty, 1), params, ...controls }),
  ).toMatchObject({ pending: true });
});

it("renders a form with the values in the stash that are under its keys", () => {
  const x = { self: { none: false as const, value: "saved" }, next: {} };
  const stash: Stash = {
    type: "list",
    list: { 0: { name: { self: { none: true }, next: { x } } } },
  };
  expect(
    render({ flow: [form], session: session(stash, 0), params, ...controls }),
  ).toMatchObject({ fields: { name: "saved" } });
});

it("throws when there is no step", () => {
  const none: Session = { state: { stack: [], stash: empty }, pending: 0 };
  expect(() =>
    render({ flow: [], session: none, params, ...controls }),
  ).toThrow("There is no step to display");
});
