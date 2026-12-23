export type Billing = "monthly" | "yearly";

export const plans = [
  { value: "starter", label: "Starter", monthly: 10, yearly: 100 },
  { value: "pro", label: "Pro", monthly: 25, yearly: 250 },
];

/** The price of a plan for all its seats, or 0 if there is no plan yet. */
export function total(plan: string, seats: number, billing: Billing): number {
  const found = plans.find((item) => item.value === plan);
  if (!found) {
    return 0;
  }
  return found[billing] * seats;
}

export function format(price: number, billing: Billing): string {
  if (billing === "monthly") {
    return `$${price}/month`;
  }
  return `$${price}/year`;
}
