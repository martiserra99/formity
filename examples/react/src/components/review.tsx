import { StepHeading } from "./step-heading";
import { Button } from "./button";
import { ArrowRight, Pencil } from "./icons";

interface ReviewProps {
  heading: string;
  content: {
    title: string;
    rows: { label: string; value: string }[];
    onEdit: () => void;
  }[];
  button: string;
  next: () => void;
  pending: boolean;
}

export function Review({
  heading,
  content,
  button,
  next,
  pending,
}: ReviewProps) {
  return (
    <div className="mx-auto w-full max-w-127.5">
      <div>
        <StepHeading>{heading}</StepHeading>
        <div className="mt-2 mb-5 flex flex-col">
          {content.map((item) => (
            <div key={item.title} className="border-b border-line py-4">
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-[19px] font-bold text-ink">{item.title}</h3>
                <button
                  type="button"
                  aria-label={`Edit ${item.title}`}
                  disabled={pending}
                  onClick={item.onEdit}
                  className="-mr-3 flex h-9 cursor-pointer items-center gap-2.5 rounded-lg px-3 text-lg font-[650] text-accent-text hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text disabled:pointer-events-none disabled:opacity-40"
                >
                  <Pencil />
                  Edit
                </button>
              </div>
              <dl className="flex flex-col gap-2">
                {item.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[110px_1fr] gap-4 text-[19px]/7 sm:grid-cols-[130px_1fr]"
                  >
                    <dt className="font-medium text-muted">{row.label}</dt>
                    <dd className="min-w-0 font-[650] wrap-break-word text-ink">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <Button
          type="button"
          className="ml-auto"
          disabled={pending}
          onClick={next}
        >
          {pending ? "Submitting..." : button}
          {!pending && <ArrowRight />}
        </Button>
      </div>
    </div>
  );
}
