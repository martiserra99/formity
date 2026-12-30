# CLAUDE.md

Guidance for Claude Code (claude.ai/code), and for anyone new to this repository.

Formity is a library for multi-step forms. The structure of a form (its branches, loops, jumps and nested flows) is declared as data, and the library walks through it.

## Rules

1. **Do only what was asked.** No renames, refactors or fixes outside the request: report them instead.
2. **Never commit unless asked.**
3. **Before finishing, run `pnpm typecheck`, `pnpm lint` and `pnpm test`**, and report the actual result. If the change affects the examples or the behaviour of the library, also run `pnpm test:e2e`.
4. **Use the terms of the [glossary](#glossary) exactly.** Do not introduce synonyms.
5. **Never mutate state in place.** Functions return new states.
6. **When a kind of node changes, update every layer together.** See [Changing a kind of node](#changing-a-kind-of-node).

## Commands

```sh
pnpm typecheck      # tsc --noEmit in every package
pnpm test           # vitest in every package
pnpm test:watch     # vitest watch across packages/*
pnpm build          # vite lib build + tsc declarations, and the examples app
pnpm dev            # start the examples app
pnpm test:e2e       # Playwright tests of the examples app
pnpm test:e2e:ui    # the same, in the Playwright UI
pnpm lint           # Biome and the Tailwind classes of the examples, without changing anything
pnpm lint:fix       # the same, applying the safe fixes
pnpm changeset      # describe a change that has to be released
pnpm check:package  # check the packages as they would be published

pnpm vitest run packages/system/src/path/to/file.test.ts   # one file
pnpm vitest run packages/system -t "test name"             # one test
pnpm test:e2e loop                                         # one file of the Playwright tests
```

Biome does not check Markdown or the order of imports. The rules turned off in `biome.json` are the ones that go against the design of the code.

## Packages

This is a pnpm + Turborepo monorepo.

| Package | Folder | What it is |
| --- | --- | --- |
| `@formity/system` | `packages/system` | The engine. Framework-agnostic, with no dependencies. |
| `@formity/react` | `packages/react` | `useFormity` and the `Formity` component. Re-exports the public types of `system`. |

`react` uses the source of `system` directly, through the `@formity/source` export condition. So there is no need to build before testing or typechecking, and type errors in `system` also appear when typechecking `react`.

When a package is built, `tsc` writes its declarations to `.types` and `rolldown.config.js` joins them into `dist/index.d.ts`. Separate files would not resolve for users with `node16` or `nodenext`.

`exports` is written twice in the `package.json` of each package: `publishConfig.exports` replaces it when publishing, without `@formity/source`. Always change both.

`examples/react` is a private app that shows the library in use, with one route per example. It also uses the source of the packages directly. To add an example, create its folder in `src/examples`, add it to `src/app/routes.ts` and to the list in `tests/navigation.spec.ts`, and write its own `tests/<example>.spec.ts`.

## Tests

In the packages, each test file is next to the module it tests.

| Package | File name | Environment |
| --- | --- | --- |
| `system` | `src/**/*.test.ts` | node |
| `react` | `src/**/*.test.tsx` | jsdom |

The tests in `packages/system/src/types` test types, with `expectTypeOf`. Only `pnpm typecheck` checks them: in `pnpm test` they always pass.

The examples app is tested with Playwright, in `examples/react/tests`, with one `*.spec.ts` file per example and shared functions in `helpers.ts`. `pnpm test` does not run these tests, only `pnpm test:e2e`, which builds the app and serves it on port 5199, so `pnpm dev` can be running too. They need Chromium: `pnpm --filter react-examples exec playwright install chromium`.

## Workflows

They are in `.github/workflows`.

- **`ci.yml`**: on pushes to `main` and pull requests. Typecheck, lint, tests, build, the check of the packages, the Playwright tests, and the tests of `react` with React 18.
- **`release.yml`** runs manually from GitHub Actions on `main`. Choose `version` to open or update the "Version Packages" pull request. After merging it, run the workflow again with `publish` to run `ci.yml` and publish to npm if CI passes. The workflow stops if Changesets reports a different action.

To release a change, run `pnpm changeset` and commit the file it creates. Never change the versions by hand. Both packages always have the same version.

## Glossary

### The flow

- **flow**: the list of nodes that defines a multi-step form.
- **node**: a leaf or a tree. It is identified by its single key (`form`, `loop`...), except a list, which is a plain array.
- **struct**: the type-level description of a flow, written with the `s` types.
- **schema**: a struct with the types of its render, inputs and params (`FlowSchema`), and also of its values in a subflow (`SubflowSchema`).

### Leaves

- **leaf**: a step, an action or variables.
- **step**: a leaf where the flow stops and renders. It is a view or a form.
- **view**: a step with no fields.
- **form**: a step with fields, each declared as `[default, keys]`.
- **action**: a function that can do something outside the flow, such as a request. It is awaited, and its result, if any, is merged into the values. It can be anywhere in the flow, except before the first step.
- **variables**: a synchronous and pure function whose result is merged into the values.

### Trees

- **tree**: a node that contains others: list, condition, choose, jump, loop or subflow.
- **jump**: a tree that wraps one node and gives it an `id`. It is also the name of the control that goes to it. When it is reached by walking, it simply enters its node.

### Data

- **inputs**: the initial values.
- **values**: the inputs plus the fields, variables and results of actions so far.
- **params**: the current values of the `params` prop.

### State

- **state**: `{ stack, stash }`. The part exposed to users (`initialState`, `capture`, `replace`).
- **session**: `{ state, pending }`. What `useFormity` stores. It is never saved or exposed to steps.
- **pending**: in the session, the number of actions being awaited. Steps receive it as a boolean with the same name (`pending > 0`).
- **stack**: the list of frames.
- **frame**: `{ path, values }`. A visited step.
- **position**: a location within one tree.
- **path**: a location within the flow, with one position per enclosing tree.
- **stash**: the field values entered in each form, restored when it is visited again.
- **keys**: what tells apart the values of the same field in the stash, for example in each iteration of a loop.

## Architecture

The paths below are inside `packages/system/src`.

### Exact and loose types

- `types/flow/exact.ts` derives the type of a flow from its schema. It goes through the struct node by node, passing the available values from each one to the next. This is what users see.
- `types/flow/loose.ts` has simple types without that information. This is what the runtime code uses.
- The public functions in `functions/index.ts` connect both: they take the exact types, cast them and call `functions/session/`.

In the exact types, once a jump is found in a scope, the values from before it are no longer available, only the inputs. A step can go directly to the jump, skipping whatever set those values.

### Walking

`functions/walk/` finds the step or action that comes next:

1. `within.ts` looks for the next leaf inside one tree.
2. `move.ts` climbs out to the parent trees when that tree has ended.
3. `index.ts` continues through variables until it reaches a step or an action. It returns its frame, or null at the end of the flow.

### Going forward

`next` and `jump` find the frame to go to and call `functions/session/advance.ts`, which:

1. Calls the actions it reaches one by one, awaiting each one and merging its result into the values.
2. Stops at the next step. At the end of the flow, it stays at the current step.

### Going back

`back` goes to the previous step in the stack. It is synchronous and does not call any action. If there is no previous step, it stays at the current one.

Only steps leave a frame in the stack, so the last one is always the current step.

### Actions

- **Updates**: `next` and `jump` return a promise and give each update of the session to `onSession`. When there are no actions, they do it synchronously.
- **Failures**: if an action fails, the promise is rejected and the state stays at the current step. The step that called the control handles the error.
- **Repetition**: an action is called each time it is reached, for example when retrying after a later one fails, or when going forward again after going back. So it has to be safe to repeat.
- **While awaiting** (`functions/session/run.ts`): steps receive `pending` as true, but the controls are not blocked. It is up to the user to disable them.
- **Overlaps**: if two controls overlap, each one continues from the state of its render, and the last one to finish wins. That is why `pending` is a count in the session, and why the session is only changed with update functions.
- **At the start**: a flow cannot begin with an action, because `start` is synchronous. It throws. What is needed before the first step does not depend on the user, so it is loaded outside the flow and given as inputs.

### Stash

The stash has the same tree structure as the flow and is addressed by path. All the iterations of a loop share the same path, so only the keys of a field tell their values apart.

### Dispatchers

`functions/flow/tree/` and `functions/stash/tree/` have one module per kind of tree, and an `index.ts` that chooses the right one. From outside, always use the `index.ts`, never the module of one kind.

## Changing a kind of node

Adding, removing or changing a kind of node means updating all of these in `packages/system/src`, together with their tests.

**Any node**

- `types/schema/`: `struct.ts`, `s.ts` and `jump-id.ts`
- `types/flow/`: `exact.ts` and `loose.ts`

**A tree**

- `types/state/`: `position.ts` and `stash.ts`
- `functions/flow/tree/`: its module and `index.ts`
- `functions/stash/tree/`: its module and `index.ts`

**A leaf**

- `functions/flow/leaf/`: its module
- `functions/walk/index.ts`: `walkFrom`
- If it is a step, also `functions/session/`: `render.ts` and `capture.ts`
