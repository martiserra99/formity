import * as ToggleGroup from "@radix-ui/react-toggle-group";

interface RadioCardsProps<T extends string> {
  label: string;
  options: { value: T; label: string }[];
  value: T;
  onChange: (value: T) => void;
  disabled: boolean;
}

export function RadioCards<T extends string>({
  label,
  options,
  value,
  onChange,
  disabled,
}: RadioCardsProps<T>) {
  return (
    <ToggleGroup.Root
      type="single"
      aria-label={label}
      disabled={disabled}
      value={value}
      onValueChange={(value) => {
        // It is empty when the selected option is clicked.
        if (value !== "") {
          onChange(value as T);
        }
      }}
      className="grid gap-2"
    >
      {options.map((option) => (
        <ToggleGroup.Item
          key={option.value}
          value={option.value}
          className="group flex h-9 cursor-pointer items-center gap-2.5 rounded-lg border border-line bg-surface px-3 text-sm text-ink hover:border-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text disabled:pointer-events-none disabled:opacity-40 data-[state=on]:border-accent-strong data-[state=on]:bg-tint"
        >
          <span className="flex size-4 shrink-0 items-center justify-center rounded-full border border-control bg-surface group-data-[state=on]:border-accent-strong">
            <span className="size-2 rounded-full bg-accent-strong opacity-0 group-data-[state=on]:opacity-100" />
          </span>
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
