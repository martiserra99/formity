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
      className="flex h-10.5 cursor-pointer items-center gap-3 rounded-[9px] px-3.5 text-lg font-[620] text-ink hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text disabled:pointer-events-none disabled:font-[550] disabled:text-muted aria-[current=step]:bg-tint aria-[current=step]:font-[620] aria-[current=step]:text-accent-text"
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
      <span className="flex size-5.5 shrink-0 items-center justify-center rounded-full border-2 border-accent-strong bg-surface">
        <span className="size-2.5 rounded-full bg-accent-strong" />
      </span>
    );
  }
  if (args.completed) {
    return (
      <span className="flex size-5.5 shrink-0 items-center justify-center rounded-full bg-accent text-on-accent">
        <Check />
      </span>
    );
  }
  return (
    <span className="size-5.5 shrink-0 rounded-full border-2 border-control bg-surface" />
  );
}
