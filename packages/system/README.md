# @formity/system

Formity tracks answers and moves between steps in a form. Use this package to build your own UI integration or run a form without a browser.

Using React? Install [`@formity/react`](https://www.npmjs.com/package/@formity/react) instead. It already includes this package.

## Installation

```sh
npm install @formity/system
```

## Example

This form asks for a delivery method. Here we pass the answer directly to `next`.

```ts
import { start, next, type Flow, type s } from "@formity/system";

type Order = { delivery: "pickup" | "shipping" };

type Schema = {
  render: string;
  struct: [s.Form<Order>, s.Submit<Order>, s.View];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({ delivery: ["pickup", []] }),
      render: () => "Choose a delivery method.",
    },
  },
  { submit: ({ delivery }) => ({ delivery }) },
  { view: () => "Order confirmed." },
];

let session = start<Schema>({ flow, inputs: {}, params: {} });

await next<Schema>({
  flow,
  session,
  fields: { delivery: "shipping" },
  params: {},
  onSession: (update) => {
    session = update(session);
  },
  onSubmit: (order) => console.log(order.delivery), // Prints "shipping".
});
```

`start` creates a session that holds the current step and answers. Apply each update in `onSession` so the next call uses the latest session.

## Working with steps

- Call `render` to get the current step’s output.
- Use `back` to return to the previous step or `jump` to go to a named step.
- Save progress with `capture`. Pass the saved state to `start` as `initialState` to resume later.

[All functions and types](./src/index.ts) · [React integration](../react/src/use-formity.ts) · [MIT license](./LICENSE)

## Changelog

See the [changelog](./CHANGELOG.md) for changes in each release.
