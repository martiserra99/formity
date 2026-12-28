import type { State } from "../session/state";

export type Next<Fields extends Record<string, unknown> = never> = (
  ...args: [Fields] extends [never] ? [] : [fields: Fields]
) => Promise<void>;

export type Back<Fields extends Record<string, unknown> = never> = (
  ...args: [Fields] extends [never] ? [] : [fields: Fields]
) => void;

export type Jump<
  Id extends string,
  Fields extends Record<string, unknown> = never,
> = (
  ...args: [Fields] extends [never] ? [id: Id] : [id: Id, fields: Fields]
) => Promise<void>;

export type Restart = () => void;

export type Capture<Fields extends Record<string, unknown> = never> = (
  ...args: [Fields] extends [never] ? [] : [fields: Fields]
) => State;

export type Replace = (State: State) => void;
