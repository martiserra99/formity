import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form, type StepProps } from "@/components/form";
import { Layout, type Values } from "./layout";
import { format, plans, type Billing } from "./prices";

export type Params = {
  /** The values of all the forms, updated as the user types. */
  values: Values;
  billing: Billing;
  onChange: (values: Partial<Values>) => void;
  onBillingChange: (billing: Billing) => void;
};

type PlanProps<T extends Record<string, unknown>> = StepProps<T> & {
  params: Params;
};

export function Plan({
  fields,
  back,
  next,
  pending,
  params,
}: PlanProps<{ plan: string; seats: number }>) {
  return (
    <Layout
      values={params.values}
      billing={params.billing}
      onBillingChange={params.onBillingChange}
      pending={pending}
    >
      <Form
        defaultValues={fields}
        resolver={zodResolver(
          z.object({
            plan: z.string().nonempty("Select a plan"),
            seats: z
              .number({ error: "Enter the number of seats" })
              .int("Enter a whole number of seats")
              .min(1, "Choose at least one seat"),
          }),
        )}
        heading="Choose your plan"
        content={[
          {
            type: "select",
            name: "plan",
            label: "Plan",
            placeholder: "Select an option",
            options: plans.map((plan) => ({
              value: plan.value,
              label: `${plan.label} (${format(plan[params.billing], params.billing)})`,
            })),
          },
          {
            type: "number",
            name: "seats",
            label: "Seats",
            placeholder: "Number of seats",
          },
        ]}
        buttons={{ back: null, next: "Next" }}
        back={back}
        next={next}
        pending={pending}
        onChange={params.onChange}
      />
    </Layout>
  );
}

export function CompanyDetails({
  fields,
  back,
  next,
  pending,
  params,
}: PlanProps<{ company: string; email: string }>) {
  return (
    <Layout
      values={params.values}
      billing={params.billing}
      onBillingChange={params.onBillingChange}
      pending={pending}
    >
      <Form
        defaultValues={fields}
        resolver={zodResolver(
          z.object({
            company: z.string().trim().nonempty("Enter your company name"),
            email: z
              .string()
              .trim()
              .pipe(z.email("Enter a valid email address")),
          }),
        )}
        heading="Your billing details"
        content={[
          {
            type: "input",
            name: "company",
            label: "Company",
            placeholder: "Your company",
          },
          {
            type: "input",
            name: "email",
            label: "Email",
            placeholder: "Your email",
          },
        ]}
        buttons={{ back: "Back", next: "Submit" }}
        back={back}
        next={next}
        pending={pending}
        onChange={params.onChange}
      />
    </Layout>
  );
}
