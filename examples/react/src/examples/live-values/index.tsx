import type { ReactNode } from "react";
import { useState } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import type { Values } from "./layout";
import { total, type Billing } from "./prices";
import { type Params, Plan, CompanyDetails } from "./components";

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
  params: Params;
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({
        plan: ["", []],
        seats: [1, []],
      }),
      render: (args) => <Plan {...args} />,
    },
  },
  {
    form: {
      fields: () => ({
        company: ["", []],
        email: ["", []],
      }),
      render: (args) => <CompanyDetails {...args} />,
    },
  },
  {
    submit: (values, params) => order(values, params.billing),
  },
  {
    // The billing cannot be changed here, so it is still the submitted one.
    view: ({ values, back, pending, params }) => (
      <Done
        output={order(values, params.billing)}
        back={back}
        pending={pending}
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

  function onChange(changed: Partial<Values>) {
    setValues((values) => ({ ...values, ...changed }));
  }

  return (
    <Formity<Schema>
      flow={flow}
      params={{ values, billing, onChange, onBillingChange: setBilling }}
      onSubmit={async (output) => {
        console.log(output);
        // Simulate a network request.
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }}
    />
  );
}
