import type { ReactNode } from "react";
import type { StepId, Steps } from "./steps";

import { StepButton } from "@/components/step-button";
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
    <div className="flex flex-col gap-6 sm:flex-row sm:gap-7.5">
      <nav
        aria-label="Steps"
        className="flex shrink-0 flex-col gap-2 border-b border-line pb-6 sm:w-52 sm:border-r sm:border-b-0 sm:pr-6 sm:pb-0"
      >
        {steps.map((step, index) => (
          <StepButton
            key={step.id}
            title={step.title}
            current={step.id === current}
            completed={index < count}
            disabled={pending || step.id === current || index > count}
            onClick={() => jump(step.id)}
          />
        ))}
      </nav>
      <div className="flex min-w-0 flex-1">{children}</div>
    </div>
  );
}
