import type { ReactNode } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import { AccountType, PersonalDetails, CompanyDetails } from "./components";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ kind: "personal" | "company" }>,
    s.Condition<{
      then: [
        s.Form<{ name: string }>,
        s.Submit<{ kind: "personal"; name: string }>,
      ];
      else: [
        s.Form<{ company: string }>,
        s.Submit<{ kind: "company"; company: string }>,
      ];
    }>,
    s.View,
  ];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({ kind: ["personal", []] }),
      render: (args) => <AccountType {...args} />,
    },
  },
  {
    condition: {
      if: (values) => values.kind === "personal",
      then: [
        {
          form: {
            fields: () => ({ name: ["", []] }),
            render: (args) => <PersonalDetails {...args} />,
          },
        },
        {
          submit: (values) => ({
            kind: "personal",
            name: values.name,
          }),
        },
      ],
      else: [
        {
          form: {
            fields: () => ({ company: ["", []] }),
            render: (args) => <CompanyDetails {...args} />,
          },
        },
        {
          submit: (values) => ({
            kind: "company",
            company: values.company,
          }),
        },
      ],
    },
  },
  {
    view: ({ values, back, pending }) => (
      <Done output={values} back={back} pending={pending} />
    ),
  },
];

export default function Condition() {
  return (
    <Formity<Schema>
      flow={flow}
      onSubmit={async (output) => {
        console.log(output);
        // Simulate a network request.
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }}
    />
  );
}
