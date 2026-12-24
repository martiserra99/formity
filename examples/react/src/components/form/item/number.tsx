import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import * as Label from "@radix-ui/react-label";

import { inputVariants, errorVariants } from "./classes";

export interface Number {
  type: "number";
  name: string;
  label: string;
  placeholder: string;
  optional?: boolean;
}

export function NumberView({ name, label, placeholder, optional }: Number) {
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
            htmlFor={id}
            className="block text-xs font-bold tracking-wider text-gray-500 uppercase"
          >
            {label}
            {optional && (
              <span className="text-xs font-normal tracking-normal text-gray-400 normal-case">
                {" "}
                — optional
              </span>
            )}
          </Label.Root>
          <input
            id={id}
            aria-invalid={Boolean(error)}
            aria-describedby={error ? errorId : undefined}
            type="number"
            placeholder={placeholder}
            className={inputVariants({ error: Boolean(error) })}
            ref={field.ref}
            name={field.name}
            onBlur={field.onBlur}
            step="any"
            value={Number.isNaN(field.value) ? "" : field.value}
            onChange={(e) => field.onChange(e.currentTarget.valueAsNumber)}
          />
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
