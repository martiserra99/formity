import type { Frame } from "./frame";
import type { Stash } from "./stash";

export type State = {
  stack: Frame[];
  stash: Stash;
};
