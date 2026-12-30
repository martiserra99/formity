import type { Flow, State, s } from "./index";

import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { useFormity } from "./index";

/** What the steps render: a text and the controls, so that the tests can use them. */
type Screen = {
  text: string;
  pending: boolean;
  next: () => Promise<void>;
  back: () => void;
  jump: (id: "end") => Promise<void>;
  restart: () => void;
  capture: () => State;
  replace: (state: State) => void;
};

type Schema = {
  render: Screen;
  struct: [
    s.Form<{ name: string }>,
    s.View,
    s.Action<void>,
    s.Jump<{ id: "end"; at: s.View }>,
  ];
  inputs: { greeting: string };
  params: Params;
};

type Params = {
  lang: string;
  save: (name: string, lang: string) => void | Promise<void>;
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({ name: ["", []] }),
      // It works as if the user always wrote "Ana".
      render: (args) => ({
        text: `Name: ${args.fields.name}`,
        pending: args.pending,
        next: () => args.next({ name: "Ana" }),
        back: () => args.back({ name: "Ana" }),
        jump: (id) => args.jump(id, { name: "Ana" }),
        restart: args.restart,
        capture: () => args.capture({ name: "Ana" }),
        replace: args.replace,
      }),
    },
  },
  {
    view: (args) => ({
      ...args,
      text: `${args.values.greeting} ${args.values.name} (${args.params.lang})`,
    }),
  },
  {
    action: (values, params) => params.save(values.name, params.lang),
  },
  {
    jump: {
      id: "end",
      at: { view: (args) => ({ ...args, text: "End" }) },
    },
  },
];

const en: Params = { lang: "en", save: () => {} };
const ca: Params = { lang: "ca", save: () => {} };

type Options = {
  params?: Params;
  initialState?: State;
};

/** Uses the flow in a component. The current step is in `result.current`. */
function renderFlow(options: Options = {}) {
  return renderHook(
    (props: Options) =>
      useFormity<Schema>({
        flow,
        inputs: { greeting: "Hello" },
        params: props.params || en,
        initialState: props.initialState,
      }),
    { initialProps: options },
  );
}

describe("steps", () => {
  it("starts at the first step", () => {
    const { result } = renderFlow();
    expect(result.current.text).toBe("Name: ");
  });

  it("goes to the next step, and back to the previous one with its fields", async () => {
    const { result } = renderFlow();
    await act(() => result.current.next());
    expect(result.current.text).toBe("Hello Ana (en)");
    act(() => result.current.back());
    expect(result.current.text).toBe("Name: Ana");
  });
  it("goes to a jump", async () => {
    const { result } = renderFlow();
    await act(() => result.current.jump("end"));
    expect(result.current.text).toBe("End");
  });

  it("saves the fields when jumping", async () => {
    const { result } = renderFlow();
    await act(() => result.current.jump("end"));
    act(() => result.current.back());
    expect(result.current.text).toBe("Name: Ana");
  });

  it("saves the fields when there is no previous step to go back to", async () => {
    const { result } = renderFlow();
    act(() => result.current.back());
    expect(result.current.text).toBe("Name: Ana");
  });

  it("has controls that continue from the current step", async () => {
    // The props are always the same, so only the session changes between renders.
    const { result } = renderFlow({ params: en });
    await act(() => result.current.next());
    expect(result.current.capture().stack).toHaveLength(2);
    await act(() => result.current.jump("end"));
    expect(result.current.capture().stack).toHaveLength(3);
    act(() => result.current.back());
    expect(result.current.text).toBe("Hello Ana (en)");
    await act(() => result.current.next());
    expect(result.current.text).toBe("End");
  });

  it("renders with the current params", async () => {
    const { result, rerender } = renderFlow({ params: en });
    await act(() => result.current.next());
    rerender({ params: ca });
    expect(result.current.text).toBe("Hello Ana (ca)");
  });

  it("throws when there is no step", () => {
    type Empty = { render: string; struct: []; inputs: {}; params: {} };
    // React logs the errors that are thrown while rendering.
    const log = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() =>
      renderHook(() => useFormity<Empty>({ flow: [], inputs: {}, params: {} })),
    ).toThrow("There is no step to display");
    log.mockRestore();
  });
});

describe("state", () => {
  it("captures a state without changing the current one", () => {
    const { result } = renderFlow();
    const state = result.current.capture();
    expect(result.current.text).toBe("Name: ");
    expect(renderFlow({ initialState: state }).result.current.text).toBe(
      "Name: Ana",
    );
  });

  it("replaces the state", async () => {
    const { result } = renderFlow();
    const state = result.current.capture();
    await act(() => result.current.next());
    act(() => result.current.replace(state));
    expect(result.current.text).toBe("Name: Ana");
  });

  it("restarts at the first step without its fields", async () => {
    const { result } = renderFlow();
    await act(() => result.current.next());
    act(() => result.current.restart());
    expect(result.current.text).toBe("Name: ");
    expect(result.current.capture().stack).toHaveLength(1);
  });

  it("restarts at the first step when it was resumed from an initial state", async () => {
    const saved = renderFlow();
    await act(() => saved.result.current.next());
    const initialState = saved.result.current.capture();
    const { result } = renderFlow({ initialState });
    expect(result.current.text).toBe("Hello Ana (en)");
    act(() => result.current.restart());
    expect(result.current.text).toBe("Name: ");
    expect(result.current.capture().stack).toHaveLength(1);
  });
});

describe("actions", () => {
  it("are called when going forward, but not when going back", async () => {
    const save = vi.fn();
    const { result } = renderFlow({ params: { ...en, save } });
    await act(() => result.current.next());
    await act(() => result.current.next());
    expect(result.current.text).toBe("End");
    expect(save).toHaveBeenCalledExactlyOnceWith("Ana", "en");
    act(() => result.current.back());
    expect(result.current.text).toBe("Hello Ana (en)");
    expect(save).toHaveBeenCalledTimes(1);
  });

  it("stay at the step with pending until they finish", async () => {
    let finish = () => {};
    const save = () =>
      new Promise<void>((resolve) => {
        finish = resolve;
      });
    const { result } = renderFlow({ params: { ...en, save } });
    await act(() => result.current.next());

    act(() => {
      void result.current.next();
    });
    expect(result.current.text).toBe("Hello Ana (en)");
    expect(result.current.pending).toBe(true);

    await act(async () => finish());
    expect(result.current.text).toBe("End");
    expect(result.current.pending).toBe(false);
  });

  it("give the error to the step when they fail, and stay at it", async () => {
    const save = () => Promise.reject(new Error("failed"));
    const { result } = renderFlow({ params: { ...en, save } });
    await act(() => result.current.next());
    await act(() => expect(result.current.next()).rejects.toThrow("failed"));
    expect(result.current.text).toBe("Hello Ana (en)");
    expect(result.current.pending).toBe(false);
  });

  it("use the current params", async () => {
    const before = vi.fn();
    const after = vi.fn();
    const { result, rerender } = renderFlow({
      params: { ...en, save: before },
    });
    await act(() => result.current.next());
    rerender({ params: { ...ca, save: after } });
    await act(() => result.current.next());
    expect(before).not.toHaveBeenCalled();
    expect(after).toHaveBeenCalledExactlyOnceWith("Ana", "ca");
  });
});

describe("inputs and params", () => {
  it("can be omitted if the schema does not declare them", () => {
    type Simple = { render: object; struct: [s.View] };
    const simple: Flow<Simple> = [
      { view: ({ values, params }) => ({ values, params }) },
    ];
    const { result } = renderHook(() => useFormity<Simple>({ flow: simple }));
    expect(result.current).toEqual({ values: {}, params: {} });
  });

  it("cannot be omitted if the schema requires them", () => {
    type Args = Parameters<typeof useFormity<Schema>>[0];
    // @ts-expect-error `inputs` is missing.
    const withoutInputs: Args = { flow, params: en };
    // @ts-expect-error `params` is missing.
    const withoutParams: Args = { flow, inputs: { greeting: "Hello" } };
    expect([withoutInputs, withoutParams]).toHaveLength(2);
  });
});
