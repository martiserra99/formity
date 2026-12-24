import { cva } from "class-variance-authority";

export const inputVariants = cva(
  // Safari on iOS zooms in on the fields with a text smaller than 16px.
  "min-h-9 w-full appearance-none rounded-lg border bg-surface px-3 py-1.5 text-base/5.5 text-ink caret-accent-strong sm:text-sm/5.5 placeholder:text-muted placeholder:opacity-100",
  {
    variants: {
      error: {
        false:
          "border-line focus-visible:border-accent-strong focus-visible:outline-1 focus-visible:outline-accent-strong",
        true: "border-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger",
      },
    },
  },
);

export const errorVariants = cva("text-[13px]/tight text-danger");
