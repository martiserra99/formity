import type { ReactNode } from "react";
import type { Billing } from "./prices";

import { RadioCards } from "@/components/radio-cards";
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
    <div className="flex flex-col gap-7.5 sm:flex-row sm:items-start">
      <div className="flex min-w-0 flex-1">{children}</div>
      <aside className="shrink-0 rounded-[14px] border-2 border-line px-5 py-4 sm:w-64.5">
        <h3 className="mb-3 text-[21px]/7 font-bold text-ink">Summary</h3>
        <RadioCards
          label="Billing"
          options={[
            { value: "monthly", label: "Monthly" },
            { value: "yearly", label: "Yearly" },
          ]}
          value={billing}
          onChange={onBillingChange}
          disabled={pending}
        />
        <dl className="mt-4 flex flex-col gap-2">
          {rows.map((row) => (
            <div
              key={row.label}
              className="group flex items-baseline justify-between gap-4 text-lg/6 last:mt-1 last:border-t last:border-line last:pt-3"
            >
              <dt className="font-medium text-muted group-last:font-bold group-last:text-ink">
                {row.label}
              </dt>
              <dd className="min-w-0 text-right font-[650] wrap-break-word text-ink tabular-nums group-last:text-[23px]/7 group-last:font-bold group-last:text-accent-text">
                {row.value === "" ? "—" : row.value}
              </dd>
            </div>
          ))}
        </dl>
      </aside>
    </div>
  );
}
