import type { State } from "./state";

export type Session = {
  state: State;
  pending: number;
};
