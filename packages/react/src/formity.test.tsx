import type { ReactNode } from "react";
import type { Flow, State, s } from "./index";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it, vi } from "vitest";

import { Formity } from "./index";

type Schema = {
  render: ReactNode;
  struct: [s.View, s.Submit<{ create: string }>, s.View];
  inputs: { name: string };
  params: { lang: string };
};

const flow: Flow<Schema> = [
  {
    view: ({ values, params, next }) => (
      <div>
        <p>
          Hello {values.name} ({params.lang})
        </p>
        <button onClick={() => next()}>Next</button>
      </div>
    ),
  },
  {
    submit: (values) => ({ create: values.name }),
  },
  { view: () => <p>End</p> },
];

it("renders the flow and goes through its steps", async () => {
  const onSubmit = vi.fn();
  render(
    <Formity<Schema>
      flow={flow}
      inputs={{ name: "Ana" }}
      params={{ lang: "en" }}
      onSubmit={onSubmit}
    />,
  );
  expect(screen.getByText("Hello Ana (en)")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(await screen.findByText("End")).toBeInTheDocument();
  expect(onSubmit).toHaveBeenCalledExactlyOnceWith({ create: "Ana" });
});

it("resumes from the initial state", () => {
  const initialState: State = {
    stack: [{ path: [{ type: "list", index: 2 }], values: {} }],
    stash: { type: "list", list: {} },
  };
  render(
    <Formity<Schema>
      flow={flow}
      inputs={{ name: "Ana" }}
      params={{ lang: "en" }}
      initialState={initialState}
    />,
  );
  expect(screen.getByText("End")).toBeInTheDocument();
});
