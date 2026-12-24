<picture>
  <source media="(prefers-color-scheme: dark)" srcset="../../.github/images/formity-motion-dark.svg">
  <img width="100%" src="../../.github/images/formity-motion.svg" alt="Formity branches by account type and repeats a step for each team member.">
</picture>

<div align="center">

# Formity React examples

Explore nine multi-step forms built with React, TypeScript, React Hook Form, and Zod.

[Formity](../../README.md) · [React package](../../packages/react/README.md) · [Documentation](https://formity.app/docs/getting-started/introduction) · [Tests](./tests)

</div>

---

## Run locally

Use Node.js 26 and pnpm. From the repository root, run

```sh
pnpm install
pnpm dev
```

Open the local URL printed by Vite. Choose an example from the header and submit the form to see its JSON output. Each example simulates a network request and logs the submitted data to the browser console.

## Explore the examples

Start with **Basic** to see how steps share answers. Try **Condition** next to see how the account type changes the questions and the inferred submission type.

| Example | What to try | Browser test |
| --- | --- | --- |
| [Basic](./src/examples/basic/index.tsx) | Enter your details, go back, and check that the form remembers your answers. | [Test](./tests/basic.spec.ts) |
| [Condition](./src/examples/condition/index.tsx) | Switch between personal and company accounts and compare the submitted fields. | [Test](./tests/condition.spec.ts) |
| [Choose](./src/examples/choose/index.tsx) | Route a support request to billing, technical support, or the default branch. | [Test](./tests/choose.spec.ts) |
| [Loop](./src/examples/loop/index.tsx) | Select several technologies and rate each one. Change their order to see how field keys preserve ratings. | [Test](./tests/loop.spec.ts) |
| [Jump](./src/examples/jump/index.tsx) | Edit an answer from the review screen and return directly to the review. | [Test](./tests/jump.spec.ts) |
| [Subflow](./src/examples/subflow/index.tsx) | Follow the [address subflow](./src/examples/subflow/address.tsx) and go back to the parent flow. | [Test](./tests/subflow.spec.ts) |
| [State](./src/examples/state/index.tsx) | Save a draft and reload the page to resume it when browser storage is available. | [Test](./tests/state.spec.ts) |
| [Live values](./src/examples/live-values/index.tsx) | Change the seat count and billing period to see the total update. | [Test](./tests/live-values.spec.ts) |
| [Sidebar](./src/examples/sidebar/index.tsx) | Complete a step to unlock the next one, then revisit earlier answers from the sidebar. | [Test](./tests/sidebar.spec.ts) |

## How an example works

Each example keeps its schema and flow in `index.tsx` and its step components and validation in `components.tsx`. Compare the [Condition flow](./src/examples/condition/index.tsx) with its [form components](./src/examples/condition/components.tsx) to see how `fields`, `next`, and `back` connect the two.

The [shared form](./src/components/form/index.tsx) handles validation and submission errors. The [route list](./src/app/routes.ts) sets the menu order and URL for each example. Vite resolves the workspace packages from source, so you can edit Formity without a separate build.

## Run the tests

From the repository root, install Chromium once and run the Playwright suite.

```sh
pnpm --filter react-examples exec playwright install chromium
pnpm test:e2e
```

Run `pnpm test:e2e condition` to check a single example or `pnpm test:e2e:ui` to open Playwright's interactive runner.

## License

[MIT](../../LICENSE)
