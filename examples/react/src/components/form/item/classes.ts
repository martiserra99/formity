import { cva } from "class-variance-authority";

export const inputVariants = cva(
  "min-h-11.5 w-full appearance-none rounded-[10px] border-2 bg-surface px-3.5 py-2 text-lg/6.5 font-medium text-ink caret-accent-strong outline-none placeholder:text-muted placeholder:opacity-100",
  {
    variants: {
      error: {
        false: "border-line focus-visible:border-accent-strong",
        true: "border-danger focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-danger focus-visible:outline-solid",
      },
    },
  },
);

export const errorVariants = cva("text-base/tight font-medium text-danger");
