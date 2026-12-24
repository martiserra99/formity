import type { ReactNode } from "react";
import type { Billing } from "./prices";

import * as ToggleGroup from "@radix-ui/react-toggle-group";

import { format, plans, total } from "./prices";

export type Values = {
  plan: string;
  seats: number;
  company: string;
  email: string;
};

interface LayoutProps {
  values: Values;
  billing: Billing;
  onBillingChange: (billing: Billing) => void;
  pending: boolean;
  children: ReactNode;
}

/** A form with the summary next to it. */
export function Layout({
  values,
  billing,
  onBillingChange,
  pending,
  children,
}: LayoutProps) {
  const plan = plans.find((item) => item.value === values.plan);
  const validSeats = Number.isSafeInteger(values.seats) && values.seats > 0;
  const rows = [
    { label: "Plan", value: plan ? plan.label : "" },
    {
      label: "Seats",
      value: Number.isNaN(values.seats) ? "" : String(values.seats),
    },
    { label: "Company", value: values.company },
    { label: "Email", value: values.email },
    {
      label: "Total",
      value: validSeats
        ? format(total(values.plan, values.seats, billing), billing)
        : "",
    },
  ];
  return (
    <div className="flex min-h-full flex-col md:flex-row">
      <div className="flex flex-1">{children}</div>
      <aside className="shrink-0 border-t border-gray-200 p-6 md:w-80 md:border-t-0 md:border-l">
        <h3 className="mb-4 text-sm font-bold text-gray-950">Summary</h3>
        <ToggleGroup.Root
          type="single"
          aria-label="Billing"
          disabled={pending}
          value={billing}
          onValueChange={(value) => {
            // It is empty when the selected option is clicked.
            if (value !== "") {
              onBillingChange(value as Billing);
            }
          }}
          className="mb-6 grid grid-cols-2 gap-2"
        >
          {["monthly", "yearly"].map((value) => (
            <ToggleGroup.Item
              key={value}
              value={value}
              className="h-10 cursor-pointer rounded-lg border border-gray-200 text-sm font-medium text-gray-950 capitalize transition-all outline-none hover:border-gray-300 focus-visible:ring-2 focus-visible:ring-gray-400/15 disabled:pointer-events-none disabled:opacity-40 data-[state=on]:border-gray-950 data-[state=on]:bg-gray-950 data-[state=on]:text-white"
            >
              {value}
            </ToggleGroup.Item>
          ))}
        </ToggleGroup.Root>
        <dl className="flex flex-col gap-2">
          {rows.map((row) => (
            <div key={row.label} className="flex justify-between gap-4 text-sm">
              <dt className="text-gray-500">{row.label}</dt>
              <dd className="min-w-0 font-medium break-words text-gray-950">
                {row.value === "" ? "—" : row.value}
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
