import { useEffect, useRef } from "react";

export function StepHeading({
  children,
  hidden = false,
}: {
  children: string;
  hidden?: boolean;
}) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <h2
      ref={ref}
      tabIndex={-1}
      className={
        hidden ? "sr-only" : "mb-6 text-center text-4xl font-bold text-gray-950"
      }
    >
      {children}
    </h2>
  );
}
