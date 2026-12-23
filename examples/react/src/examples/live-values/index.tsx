import type { ReactNode } from "react";
import type { Flow, OnSubmit, SubmitOutput, s } from "@formity/react";
import type { Values } from "./layout";
import type { Billing } from "./prices";

import { useCallback, useState } from "react";
import { Formity } from "@formity/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Done } from "@/components/done";
import { Form } from "@/components/form";

import { Layout } from "./layout";
import { format, plans, total } from "./prices";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ plan: string; seats: number }>,
    s.Form<{ company: string; email: string }>,
    s.Submit<{
      plan: string;
      seats: number;
      company: string;
      email: string;
      billing: Billing;
      total: number;
    }>,
    s.View,
  ];
  params: {
    /** The values of all the forms, updated as the user types. */
    values: Values;
    billing: Billing;
    onChange: (values: Partial<Values>) => void;
    onBillingChange: (billing: Billing) => void;
  };
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({
        plan: ["", []],
        seats: [1, []],
      }),
      render: (args) => (
        <Layout
          values={args.params.values}
          billing={args.params.billing}
          onBillingChange={args.params.onBillingChange}
          pending={args.pending}
        >
          <Form
            key="plan"
            defaultValues={args.fields}
            resolver={zodResolver(
              z.object({
                plan: z.string().nonempty("Required"),
                seats: z.number().min(1, "Min. 1"),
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
                  label: `${plan.label} (${format(plan[args.params.billing], args.params.billing)})`,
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
            back={args.back}
            next={args.next}
            pending={args.pending}
            onChange={args.params.onChange}
          />
        </Layout>
      ),
    },
  },
  {
    form: {
      fields: () => ({
        company: ["", []],
        email: ["", []],
      }),
      render: (args) => (
        <Layout
          values={args.params.values}
          billing={args.params.billing}
          onBillingChange={args.params.onBillingChange}
          pending={args.pending}
        >
          <Form
            key="details"
            defaultValues={args.fields}
            resolver={zodResolver(
              z.object({
                company: z.string().nonempty("Required"),
                email: z.email("Invalid email"),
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
            back={args.back}
            next={args.next}
            pending={args.pending}
            onChange={args.params.onChange}
          />
        </Layout>
      ),
    },
  },
  {
    submit: (values, params) => order(values, params.billing),
  },
  {
    // The billing cannot be changed here, so it is still the submitted one.
    view: (args) => (
      <Done
        output={order(args.values, args.params.billing)}
        back={args.back}
        pending={args.pending}
      />
    ),
  },
];

function order(values: Values, billing: Billing) {
  return {
    ...values,
    billing,
    total: total(values.plan, values.seats, billing),
  };
}

export default function LiveValues() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [values, setValues] = useState<Values>({
    plan: "",
    seats: 1,
    company: "",
    email: "",
  });

  const onSubmit = useCallback<OnSubmit<Schema>>(
    async (output: SubmitOutput<Schema>) => {
      // Show output in the console
      console.log(output);

      // Simulate a network request
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
    [],
  );

  function onChange(changed: Partial<Values>) {
    setValues((values) => ({ ...values, ...changed }));
  }

  return (
    <Formity<Schema>
      flow={flow}
      params={{ values, billing, onChange, onBillingChange: setBilling }}
      onSubmit={onSubmit}
    />
  );
}
