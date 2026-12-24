<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/martiserra99/formity/main/.github/images/formity-motion-dark.svg">
  <img width="100%" src="https://raw.githubusercontent.com/martiserra99/formity/main/.github/images/formity-motion.svg" alt="Formity branches by account type. A personal account asks for a name, while a company account repeats a step for each team member.">
</picture>

<div align="center">

[![MIT license](https://img.shields.io/badge/license-MIT-34d399)](https://github.com/martiserra99/formity/blob/main/LICENSE)
[![npm version](https://img.shields.io/npm/v/@formity/react?color=34d399)](https://www.npmjs.com/package/@formity/react)
[![npm downloads](https://img.shields.io/npm/dm/@formity/react?color=34d399)](https://www.npmjs.com/package/@formity/react)

**Formity** is an open-source React library for building type-safe multi-step forms with advanced logic and the form library of your choice.

[Website](https://formity.app/) · [Documentation](https://formity.app/docs/getting-started/introduction) · [Getting started](#getting-started) · [Examples](https://github.com/martiserra99/formity/tree/main/examples/react/src/examples) · [Contributing](https://github.com/martiserra99/formity/blob/main/CONTRIBUTING.md)

</div>

---

## Advanced logic

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/martiserra99/formity/main/.github/images/advanced-logic-dark.svg">
  <img width="100%" src="https://raw.githubusercontent.com/martiserra99/formity/main/.github/images/advanced-logic.svg" alt="Examples of branching, repeating steps, editing an answer, generating fields, calculating totals, and resuming a saved form.">
</picture>

<div align="center">

[Conditions](https://github.com/martiserra99/formity/blob/main/examples/react/src/examples/condition/index.tsx) · [Loops](https://github.com/martiserra99/formity/blob/main/examples/react/src/examples/loop/index.tsx) · [Jumps](https://github.com/martiserra99/formity/blob/main/examples/react/src/examples/jump/index.tsx) · [Save and resume](https://github.com/martiserra99/formity/blob/main/examples/react/src/examples/state/index.tsx)

</div>

## Type inference

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/martiserra99/formity/main/.github/images/type-inference-dark.svg">
  <img width="100%" src="https://raw.githubusercontent.com/martiserra99/formity/main/.github/images/type-inference.svg" alt="TypeScript narrows the inferred submission type to a company or personal account based on output.kind.">
</picture>

<div align="center">

[Discriminated unions](https://github.com/martiserra99/formity/blob/main/examples/react/src/examples/condition/index.tsx)

</div>

## Form library integration

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/martiserra99/formity/main/.github/images/form-library-integration-dark.svg">
  <img width="100%" src="https://raw.githubusercontent.com/martiserra99/formity/main/.github/images/form-library-integration.svg" alt="React Hook Form, Formik, and TanStack Form each validate an email address and pass the answers to Formity.">
</picture>

<div align="center">

[React Hook Form + Zod](https://github.com/martiserra99/formity/blob/main/examples/react/src/examples/basic/components.tsx) · [Form component](https://github.com/martiserra99/formity/blob/main/examples/react/src/components/form/index.tsx)

</div>

## Getting started

Install Formity in your React project.

```sh
npm install @formity/react
```

<details>
<summary>Build a multi-step form with conditional logic</summary>

This registration form takes a different path for personal and company accounts.

```tsx
import type { ReactNode } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import { AccountType, PersonalDetails, CompanyDetails } from "./components";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ kind: "personal" | "company" }>,
    s.Condition<{
      then: [
        s.Form<{ name: string }>,
        s.Submit<{ kind: "personal"; name: string }>,
      ];
      else: [
        s.Form<{ company: string }>,
        s.Submit<{ kind: "company"; company: string }>,
      ];
    }>,
    s.View,
  ];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({ kind: ["personal", []] }),
      render: (args) => <AccountType {...args} />,
    },
  },
  {
    condition: {
      if: (values) => values.kind === "personal",
      then: [
        {
          form: {
            fields: () => ({ name: ["", []] }),
            render: (args) => <PersonalDetails {...args} />,
          },
        },
        {
          submit: (values) => ({
            kind: "personal",
            name: values.name,
          }),
        },
      ],
      else: [
        {
          form: {
            fields: () => ({ company: ["", []] }),
            render: (args) => <CompanyDetails {...args} />,
          },
        },
        {
          submit: (values) => ({
            kind: "company",
            company: values.company,
          }),
        },
      ],
    },
  },
  {
    view: ({ values, back, pending }) => (
      <Done output={values} back={back} pending={pending} />
    ),
  },
];

export default function Condition() {
  return (
    <Formity<Schema>
      flow={flow}
      onSubmit={(output) => {
        if (output.kind === "personal") {
          console.log(output.name);
        } else {
          console.log(output.company);
        }
      }}
    />
  );
}
```

Formity automatically infers the type of `output` from the schema.

```ts
type Output =
  | { kind: "personal"; name: string }
  | { kind: "company"; company: string };
```

</details>

[View the full example →](https://github.com/martiserra99/formity/tree/main/examples/react/src/examples/condition)

## Packages

- [`@formity/react`](https://github.com/martiserra99/formity/tree/main/packages/react) provides the `Formity` component and the `useFormity` hook.
- [`@formity/system`](https://github.com/martiserra99/formity/tree/main/packages/system) defines the flow types and handles navigation and state across steps.

[Changelog](https://github.com/martiserra99/formity/blob/main/CHANGELOG.md)

## Development

Run the [React examples](https://github.com/martiserra99/formity/tree/main/examples/react) locally with Node.js 26 and pnpm.

```sh
git clone https://github.com/martiserra99/formity.git
cd formity
pnpm install
pnpm dev
```

## Contributing

We welcome new examples, bug fixes, and integrations with other frameworks. See the [contributing guide](https://github.com/martiserra99/formity/blob/main/CONTRIBUTING.md) to get involved.

## License

Formity is available under the [MIT license](https://github.com/martiserra99/formity/blob/main/LICENSE).
