import type { Position } from "./position";

export type Frame = {
  path: Position[];
  values: Record<string, unknown>;
};
