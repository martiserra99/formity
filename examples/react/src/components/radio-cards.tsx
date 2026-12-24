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
          className="group flex h-10.75 cursor-pointer items-center gap-3 rounded-[9px] border-2 border-line bg-surface px-3 text-lg font-[650] text-ink hover:border-control focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text disabled:pointer-events-none disabled:opacity-40 data-[state=on]:border-accent-strong data-[state=on]:bg-tint"
        >
          <span className="flex size-5 shrink-0 items-center justify-center rounded-full border-2 border-control bg-surface group-data-[state=on]:border-accent-strong">
            <span className="size-2.25 rounded-full bg-accent-strong opacity-0 group-data-[state=on]:opacity-100" />
          </span>
          {option.label}
        </ToggleGroup.Item>
      ))}
    </ToggleGroup.Root>
  );
}
