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
      className={"text-[23px]/7 font-bold text-balance text-ink outline-none"}
    >
      {children}
    </h2>
  );
}
