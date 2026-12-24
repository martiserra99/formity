# @formity/system

The framework-independent core of [Formity](https://formity.app/).

> **Note:** Use this package to build a framework integration or run a form without a UI. For React apps, install [@formity/react](https://www.npmjs.com/package/@formity/react). It includes this package as a dependency.

## Installation

```sh
pnpm add @formity/system
```

## What is this package?

`@formity/system` tracks the current step, collects answers, and decides which step comes next. Your integration stores the session and chooses how to display each step.

## Features

- **Typed flows** — Define steps with `s` and `Flow`. TypeScript infers the submission type from each path through the form.
- **Conditional logic** — Branch on earlier answers, repeat steps in a loop, or reuse a sequence of steps as a subflow.
- **Navigation** — Start a session with `start` and move between steps with `next`, `back`, and `jump`.
- **Rendering** — Call `render` to get the current step’s output in the format specified by your schema.
- **Save and resume** — Use `capture` to save progress, including unsent edits. Restore it with `replace` or pass it as `initialState` to `start`.

## Usage

Import functions and types directly from `@formity/system`.

```ts
import { start, render, next, back, jump, capture, replace, type Flow, type s } from "@formity/system";
```

### Run a delivery flow without a UI

The first call to `next` supplies the delivery method. The second confirms the order and runs the submit step.

```ts
import { start, next, type Flow, type OnSession, type s } from "@formity/system";

type Order = { delivery: "pickup" | "shipping" };

type Schema = {
  render: string;
  struct: [s.Form<Order>, s.View, s.Submit<Order>, s.View];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({ delivery: ["pickup", []] }),
      render: () => "Choose a delivery method.",
    },
  },
  { view: ({ values }) => `Confirm ${values.delivery}?` },
  { submit: ({ delivery }) => ({ delivery }) },
  { view: () => "Order confirmed." },
];

const params = {};
let session = start<Schema>({ flow, inputs: {}, params });

const onSession: OnSession = (update) => {
  session = update(session);
};

function advance(fields: Order | Record<string, never>) {
  return next<Schema>({
    flow,
    session,
    fields,
    params,
    onSession,
    onSubmit: (order) => console.log(order.delivery),
  });
}

await advance({ delivery: "shipping" });
await advance({}); // Logs "shipping".
```

The caller owns the session. Apply every update to the latest session, including updates while a submission is pending. Await each navigation before starting another.

## API Reference

See the [public exports](https://github.com/martiserra99/formity/blob/main/packages/system/src/index.ts) for all functions and types. The [`useFormity` hook](https://github.com/martiserra99/formity/blob/main/packages/react/src/use-formity.ts) shows how React connects session updates, navigation, and rendering. For more on defining flows, see the [Formity documentation](https://formity.app/docs/getting-started/introduction).

## Contributing

See the [contributing guide](https://github.com/martiserra99/formity/blob/main/CONTRIBUTING.md) in the main Formity repository.
