import type { ReactNode } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import { address, type AddressSchema } from "./address";
import { Name } from "./components";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ name: string }>,
    s.Subflow<AddressSchema>,
    s.Submit<{
      name: string;
      country: string;
      city: string;
      street: string;
      postalCode: string;
    }>,
    s.View,
  ];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({ name: ["", []] }),
      render: (args) => <Name {...args} />,
    },
  },
  {
    subflow: address,
  },
  {
    submit: (values) => values,
  },
  {
    view: ({ values, back, pending }) => (
      <Done output={values} back={back} pending={pending} />
    ),
  },
];

export default function Subflow() {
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
