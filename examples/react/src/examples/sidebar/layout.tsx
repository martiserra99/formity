import type { ReactNode } from "react";
import type { StepId, Steps } from "./steps";

import { Check } from "lucide-react";

import { completed, steps } from "./steps";

interface LayoutProps {
  current: StepId;
  values: Steps;
  jump: (id: StepId) => void;
  pending: boolean;
  children: ReactNode;
}

/** A form with the list of steps next to it. */
export function Layout({
  current,
  values,
  jump,
  pending,
  children,
}: LayoutProps) {
  const count = completed(values);
  return (
    <div className="flex min-h-full flex-col md:flex-row">
      <nav
        aria-label="Steps"
        className="flex shrink-0 flex-col gap-1 border-b border-gray-200 p-4 md:w-64 md:border-r md:border-b-0"
      >
        {steps.map((step, index) => (
          <button
            key={step.id}
            type="button"
            aria-current={step.id === current ? "step" : undefined}
            disabled={pending || step.id === current || index > count}
            onClick={() => jump(step.id)}
            className="flex h-10 cursor-pointer items-center justify-between rounded-lg px-4 text-sm font-medium text-gray-500 transition-all outline-none hover:bg-gray-100 focus-visible:ring-2 focus-visible:ring-gray-400/15 disabled:pointer-events-none disabled:text-gray-300 aria-[current=step]:bg-gray-100 aria-[current=step]:text-gray-950"
          >
            {step.title}
            {index < count && <Check size={14} aria-label="Completed" />}
          </button>
        ))}
      </nav>
      <div className="flex flex-1">{children}</div>
    </div>
  );
}
