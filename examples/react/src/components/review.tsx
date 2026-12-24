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
    <div className="mx-auto w-full max-w-100">
      <div>
        <StepHeading>{heading}</StepHeading>
        <div className="mt-1 mb-5 flex flex-col">
          {content.map((item) => (
            <div key={item.title} className="border-b border-line py-4">
              <div className="mb-1 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-ink">{item.title}</h3>
                <button
                  type="button"
                  aria-label={`Edit ${item.title}`}
                  disabled={pending}
                  onClick={item.onEdit}
                  className="-mr-2.5 flex h-8 cursor-pointer items-center gap-2 rounded-md px-2.5 text-sm font-semibold text-accent-text hover:bg-tint focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-text disabled:pointer-events-none disabled:opacity-40"
                >
                  <Pencil />
                  Edit
                </button>
              </div>
              <dl className="flex flex-col gap-1.5">
                {item.rows.map((row) => (
                  <div
                    key={row.label}
                    className="grid grid-cols-[110px_1fr] gap-4 text-sm"
                  >
                    <dt className="text-muted">{row.label}</dt>
                    <dd className="min-w-0 font-medium wrap-break-word text-ink">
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
