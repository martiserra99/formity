import { useId } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { ChevronDown } from "lucide-react";
import * as Label from "@radix-ui/react-label";
import * as RadixSelect from "@radix-ui/react-select";

import { cn } from "@/lib/cn";

import { inputVariants, errorVariants } from "./classes";

export interface Select {
  type: "select";
  name: string;
  label: string;
  placeholder: string;
  options: { value: string; label: string }[];
  optional?: boolean;
}

export function SelectView({
  name,
  label,
  placeholder,
  options,
  optional,
}: Select) {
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
          <Label.Root
            htmlFor={id}
            className="block text-sm font-medium text-muted"
          >
            {label}
            {optional && <span className="font-normal"> — optional</span>}
          </Label.Root>
          <RadixSelect.Root value={field.value} onValueChange={field.onChange}>
            <RadixSelect.Trigger
              ref={field.ref}
              id={id}
              aria-invalid={Boolean(error)}
              aria-describedby={error ? errorId : undefined}
              className={cn(
                inputVariants({ error: Boolean(error) }),
                "group flex cursor-pointer items-center justify-between gap-3 text-left data-placeholder:text-muted data-[state=open]:border-accent-strong",
              )}
            >
              <RadixSelect.Value placeholder={placeholder} />
              <RadixSelect.Icon asChild>
                <ChevronDown
                  size={16}
                  className="shrink-0 text-muted group-data-[state=open]:rotate-180"
                />
              </RadixSelect.Icon>
            </RadixSelect.Trigger>
            <RadixSelect.Portal>
              <RadixSelect.Content
                position="popper"
                sideOffset={4}
                className="z-50 w-(--radix-select-trigger-width) overflow-hidden rounded-lg border border-line bg-surface"
              >
                <RadixSelect.Viewport className="p-1">
                  {options.map((option) => (
                    <RadixSelect.Item
                      key={option.value}
                      value={option.value}
                      className="relative flex cursor-pointer items-center rounded-md px-2.5 py-1.5 text-sm text-ink outline-none select-none data-disabled:pointer-events-none data-disabled:text-muted data-highlighted:bg-tint data-highlighted:text-accent-text"
                    >
                      <RadixSelect.ItemText>
                        {option.label}
                      </RadixSelect.ItemText>
                    </RadixSelect.Item>
                  ))}
                </RadixSelect.Viewport>
              </RadixSelect.Content>
            </RadixSelect.Portal>
          </RadixSelect.Root>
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
