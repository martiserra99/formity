import { Highlight } from "prism-react-renderer";

import { cn } from "@/lib/cn";

import { StepHeading } from "./step-heading";
import { Button } from "./button";

interface DoneProps<T> {
  output: T;
  back: () => void;
  pending: boolean;
}

export function Done<T>({ output, back, pending }: DoneProps<T>) {
  return (
    <div className="flex min-h-full w-full items-center justify-center px-4 py-8 font-sans">
      <div className="flex w-full max-w-md flex-col gap-4">
        <StepHeading hidden>Submitted answers</StepHeading>
        <div className="scrollbar-hide max-h-[calc(100vh-12rem)] w-full overflow-auto overscroll-none rounded-xl border border-neutral-800 bg-neutral-950 px-4 py-3">
          <Highlight
            code={JSON.stringify(output, null, 2)}
            language="json"
            theme={{ plain: {}, styles: [] }}
          >
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
              <pre
                className={cn(
                  className,
                  "flex overflow-x-auto font-mono text-base leading-[170%]",
                )}
                style={style}
              >
                <code>
                  {tokens.map((line, lineIndex) => (
                    <div key={lineIndex} {...getLineProps({ line })}>
                      {line.map((token, tokenIndex) => (
                        <span key={tokenIndex} {...getTokenProps({ token })} />
                      ))}
                    </div>
                  ))}
                </code>
              </pre>
            )}
          </Highlight>
        </div>
        <Button variant="secondary" disabled={pending} onClick={back}>
          Back
        </Button>
      </div>
    </div>
  );
}
