import type { State } from "@formity/react";
import { z } from "zod";

// Bump the version when the flow or its fields change.
export const key = "formity-examples-state-v1";

// Only the two form steps can save progress. Their drafts may be incomplete.
const field = z.object({
  self: z.object({ none: z.literal(false), value: z.string() }),
  next: z.strictObject({}),
});
const first = z.object({
  path: z.tuple([z.object({ type: z.literal("list"), index: z.literal(0) })]),
  values: z.strictObject({}),
});
const second = z.object({
  path: z.tuple([z.object({ type: z.literal("list"), index: z.literal(1) })]),
  values: z.strictObject({
    name: z.string().trim().min(1),
    surname: z.string().trim().min(1),
  }),
});
const nameFields = z.strictObject({
  "0": z.strictObject({ name: field, surname: field }),
});
const allFields = nameFields.extend({
  "1": z.strictObject({ city: field, about: field }),
});
const draft = z
  .object({
    stack: z.union([z.tuple([first]), z.tuple([first, second])]),
    stash: z.object({
      type: z.literal("list"),
      list: z.union([nameFields, allFields]),
    }),
  })
  .refine(({ stack, stash }) => stack.length === 1 || "1" in stash.list);

export function read(): State | null {
  try {
    const saved = localStorage.getItem(key);
    if (saved === null) return null;
    const result = draft.safeParse(JSON.parse(saved));
    return result.success ? result.data : null;
  } catch {
    // Invalid JSON or unavailable storage. Start a fresh form.
    return null;
  }
}

export function write(state: State | null): boolean {
  try {
    if (state === null) {
      localStorage.removeItem(key);
    } else {
      localStorage.setItem(key, JSON.stringify(state));
    }
    return true;
  } catch {
    return false;
  }
}
