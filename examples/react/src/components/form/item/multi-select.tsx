import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import * as Label from "@radix-ui/react-label";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { cva } from "class-variance-authority";

import { Check } from "../../icons";
import { errorVariants } from "./classes";

const itemVariants = cva(
  "group flex h-11 w-full cursor-pointer items-center gap-2.5 rounded-lg border bg-surface px-3 text-sm text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text data-[state=on]:border-accent-strong data-[state=on]:bg-tint",
  {
    variants: {
      error: {
        false: "border-line hover:border-control",
        true: "border-danger",
      },
    },
  },
);

export interface MultiSelect {
  type: "multi-select";
  name: string;
  label: string;
  options: { value: string; label: string }[];
  optional?: boolean;
}

export function MultiSelectView({
  name,
  label,
  options,
  optional,
}: MultiSelect) {
  const id = useId();
  const errorId = `${id}-error`;
  const { control, formState } = useFormContext();
  const error = formState.errors[name] as { message: string } | undefined;
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <div className="flex flex-col gap-1.5">
          <Label.Root id={id} className="block text-sm font-medium text-muted">
            {label}
            {optional && <span className="font-normal"> — optional</span>}
          </Label.Root>
          <ToggleGroup.Root
            type="multiple"
            aria-labelledby={id}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            value={field.value}
            onValueChange={field.onChange}
            className="grid w-full gap-2.5 sm:grid-cols-2"
          >
            {options.map((option) => (
              <ToggleGroup.Item
                key={option.value}
                value={option.value}
                className={itemVariants({ error: Boolean(error) })}
              >
                <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full border border-control bg-surface text-transparent group-data-[state=on]:border-accent group-data-[state=on]:bg-accent group-data-[state=on]:text-on-accent">
                  <Check />
                </span>
                {option.label}
              </ToggleGroup.Item>
            ))}
          </ToggleGroup.Root>
          {error && (
            <span id={errorId} className={errorVariants()}>
              {error.message}
            </span>
          )}
        </div>
      )}
    />
  );
}
