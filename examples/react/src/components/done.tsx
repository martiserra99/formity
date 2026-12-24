import { Highlight } from "prism-react-renderer";

import { cn } from "@/lib/cn";

import { StepHeading } from "./step-heading";
import { Button } from "./button";
import { ArrowLeft, Check } from "./icons";

interface DoneProps<T> {
  output: T;
  back: () => void;
  pending: boolean;
}

export function Done<T>({ output, back, pending }: DoneProps<T>) {
  return (
    <div className="mx-auto w-full max-w-118">
      <div className="flex w-full flex-col items-center gap-5">
        <span className="flex size-15.5 items-center justify-center rounded-full bg-accent text-[#050c14]">
          <Check className="h-auto w-9" />
        </span>
        <StepHeading>Submitted answers</StepHeading>
        <div className="scrollbar-hide w-full overflow-auto rounded-[14px] border-2 border-line bg-surface px-5 py-4">
          <Highlight
            code={JSON.stringify(output, null, 2)}
            language="json"
            theme={{ plain: {}, styles: [] }}
          >
            {({ className, style, tokens, getLineProps, getTokenProps }) => (
              <pre
                className={cn(
                  className,
                  "flex overflow-x-auto font-mono text-lg/6.75 tracking-normal",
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
        <Button
          variant="secondary"
          className="self-start"
          disabled={pending}
          onClick={back}
        >
          <ArrowLeft />
          Back
        </Button>
      </div>
    </div>
  );
}
