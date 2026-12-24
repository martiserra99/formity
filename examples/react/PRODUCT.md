# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

React developers evaluating Formity. They have a multi-step form to build and are deciding whether the library can handle it. They try the examples and read their code to find out.

## Product Purpose

Formity is an open-source React library for building type-safe multi-step forms with advanced logic and the form library of your choice. This app shows it in use, with one route per example.

It succeeds when a developer can recognize their own case in an example, see it work and understand the code behind it.

## Positioning

The structure of a form (its branches, loops, jumps and nested flows) is declared as data, and Formity walks through it. The types of the values and of each submission are inferred from the schema. Formity does not render or validate fields: that stays with the user's components and form library.

## Operating Context

- The app runs locally from a clone of the repository, with `pnpm dev`. The READMEs link to the code of the examples on GitHub, so many developers may read an example without running it.
- The documentation is at <https://formity.app/docs/getting-started/introduction>.
- Each example keeps its schema and flow in `index.tsx`, and its step components and validation in `components.tsx`.

## Capabilities and Constraints

- Nine examples: Basic, Condition, Choose, Loop, Jump, Subflow, State, Live values and Sidebar. They are chosen from a menu in the header.
- Each example simulates a network request on submit, logs the output to the console and shows it as JSON.
- **The code of the examples has to stay simple enough to read and copy, even if that limits the design.**
- The stack is React, TypeScript, Vite, Tailwind CSS, Radix UI, React Hook Form and Zod.
- Playwright tests cover every example and check visible text such as headings and labels. A change of copy may need a change in `tests`.
- Terms such as flow, step, form, view, jump and submit follow the glossary in the root `CLAUDE.md`. Do not introduce synonyms.

## Brand Commitments

- The name is Formity.
- The current look of the app was not confirmed as a commitment, and neither was matching formity.app.

## Evidence on Hand

- The nine working examples, in `src/examples`.
- Animated images of the library's features, in light and dark versions, in `.github/images` at the root of the repository.
- There are no testimonials, user logos, case studies or benchmarks in the repository. Do not invent them.

## Product Principles

1. The code is part of the product. A design that makes an example harder to read or copy is a worse design.
2. Each example makes one capability of the library clear.
3. Show real behaviour, with working forms and real output, instead of claims.
4. Keep clear what Formity does and what the user's components and form library do.

## Accessibility & Inclusion

The target is WCAG 2.2 AA, including full keyboard use and support for reduced motion. The app has not been audited against it yet.
