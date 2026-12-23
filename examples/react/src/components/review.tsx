import { Button } from "./button";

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
    <div className="flex min-h-full w-full items-center justify-center px-4 py-8">
      <div className="w-full max-w-md">
        <h2 className="mb-6 text-center text-4xl font-bold text-gray-950">
          {heading}
        </h2>
        <div className="mb-6 flex flex-col gap-4">
          {content.map((item) => (
            <div
              key={item.title}
              className="rounded-lg border border-gray-200 p-4"
            >
              <div className="mb-3 flex items-center justify-between">
                <h3 className="text-sm font-bold text-gray-950">
                  {item.title}
                </h3>
                <button
                  type="button"
                  aria-label={`Edit ${item.title}`}
                  disabled={pending}
                  onClick={item.onEdit}
                  className="cursor-pointer text-sm font-semibold text-gray-500 hover:text-gray-950 disabled:pointer-events-none disabled:opacity-40"
                >
                  Edit
                </button>
              </div>
              <dl className="flex flex-col gap-2">
                {item.rows.map((row) => (
                  <div
                    key={row.label}
                    className="flex justify-between gap-4 text-sm"
                  >
                    <dt className="text-gray-500">{row.label}</dt>
                    <dd className="font-medium text-gray-950">{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
        <Button type="button" disabled={pending} onClick={next}>
          {pending ? "Submitting..." : button}
        </Button>
      </div>
    </div>
  );
}
