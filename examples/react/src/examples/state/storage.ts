import type { State } from "@formity/react";

const key = "formity-examples-state";

/** A saved state only works with the flow that it was captured from. */
export function read(): State | null {
  const saved = localStorage.getItem(key);
  if (saved === null) {
    return null;
  }
  return JSON.parse(saved) as State;
}

export function write(state: State): void {
  localStorage.setItem(key, JSON.stringify(state));
}

export function clear(): void {
  localStorage.removeItem(key);
}
