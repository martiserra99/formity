import type { ReactNode } from "react";
import type { Flow, State, s } from "./index";

import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { expect, it } from "vitest";

import { Formity } from "./index";

type Schema = {
  render: ReactNode;
  struct: [s.View, s.Action<{ id: string }>, s.View];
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
    action: async (values) => ({ id: `${values.name}-1` }),
  },
  { view: ({ values }) => <p>End {values.id}</p> },
];

it("renders the flow and goes through its steps", async () => {
  render(
    <Formity<Schema>
      flow={flow}
      inputs={{ name: "Ana" }}
      params={{ lang: "en" }}
    />,
  );
  expect(screen.getByText("Hello Ana (en)")).toBeInTheDocument();
  await userEvent.click(screen.getByRole("button", { name: "Next" }));
  expect(await screen.findByText("End Ana-1")).toBeInTheDocument();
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
