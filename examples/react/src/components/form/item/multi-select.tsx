import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import * as Label from "@radix-ui/react-label";
import * as ToggleGroup from "@radix-ui/react-toggle-group";
import { cva } from "class-variance-authority";

import { Check } from "../../icons";
import { errorVariants } from "./classes";

const itemVariants = cva(
  "group flex h-16.75 w-full cursor-pointer items-center gap-3 rounded-[11px] border-2 bg-surface px-4 text-xl font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text data-[state=on]:border-accent-strong data-[state=on]:bg-tint",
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
        <div className="flex flex-col gap-2">
          <Label.Root
            id={id}
            className="block text-[17px]/6 font-semibold text-muted"
          >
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
            className="grid w-full gap-4 sm:grid-cols-2"
          >
            {options.map((option) => (
              <ToggleGroup.Item
                key={option.value}
                value={option.value}
                className={itemVariants({ error: Boolean(error) })}
              >
                <span className="flex size-5.5 shrink-0 items-center justify-center rounded-full border-2 border-control bg-surface text-transparent group-data-[state=on]:border-accent group-data-[state=on]:bg-accent group-data-[state=on]:text-on-accent">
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
