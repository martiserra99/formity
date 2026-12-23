import type { FormStash, FieldStash } from "../../types/session/stash";

export function get(
  form: FormStash,
  name: string,
  keys: PropertyKey[],
  defaultValue: unknown,
): unknown {
  let current: FieldStash = { self: { none: true }, next: form };
  for (const key of [name, ...keys]) {
    if (Object.hasOwn(current.next, key)) {
      current = current.next[key]!;
    } else {
      return defaultValue;
    }
  }
  if (current.self.none) {
    return defaultValue;
  }
  return current.self.value;
}

export function set(
  form: FormStash,
  name: string,
  keys: PropertyKey[],
  value: unknown,
): FormStash {
  const root: FieldStash = { self: { none: true }, next: { ...form } };
  let current = root;
  for (const key of [name, ...keys]) {
    let next: FieldStash = { self: { none: true }, next: {} };
    if (Object.hasOwn(current.next, key)) {
      const field = current.next[key]!;
      next = { ...field, next: { ...field.next } };
    }
    current.next[key] = next;
    current = next;
  }
  current.self = { none: false, value };
  return root.next;
}
