import { Check } from "./icons";

interface StepButtonProps {
  title: string;
  current: boolean;
  completed: boolean;
  disabled: boolean;
  onClick: () => void;
}

/** A step in a list of steps, with an icon that shows its progress. */
export function StepButton({
  title,
  current,
  completed,
  disabled,
  onClick,
}: StepButtonProps) {
  return (
    <button
      type="button"
      aria-current={current ? "step" : undefined}
      disabled={disabled}
      onClick={onClick}
      className="flex h-9 cursor-pointer items-center gap-2.5 rounded-lg px-2.5 text-sm text-ink hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text disabled:pointer-events-none disabled:text-muted aria-[current=step]:bg-tint aria-[current=step]:font-medium aria-[current=step]:text-accent-text"
    >
      <Indicator current={current} completed={completed} />
      {title}
      {completed && <span className="sr-only">Completed</span>}
    </button>
  );
}

function Indicator(args: { current: boolean; completed: boolean }) {
  if (args.current) {
    return (
      <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full border border-accent-strong bg-surface">
        <span className="size-2 rounded-full bg-accent-strong" />
      </span>
    );
  }
  if (args.completed) {
    return (
      <span className="flex size-4.5 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
        <Check />
      </span>
    );
  }
  return (
    <span className="size-4.5 shrink-0 rounded-full border border-control bg-surface" />
  );
}
