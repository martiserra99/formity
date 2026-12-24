import { useEffect, useRef } from "react";

export function StepHeading({ children }: { children: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    ref.current?.focus();
  }, []);

  return (
    <h2
      ref={ref}
      tabIndex={-1}
      className={"text-lg/6 font-semibold text-balance text-ink outline-none"}
    >
      {children}
    </h2>
  );
}
