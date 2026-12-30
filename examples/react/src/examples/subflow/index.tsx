import type { ReactNode } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import { send } from "@/lib/send";
import { address, type AddressSchema } from "./address";
import { Name } from "./components";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ name: string }>,
    s.Subflow<AddressSchema>,
    s.Action<void>,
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
    action: (values) => send(values),
  },
  {
    view: ({ values, back, pending }) => (
      <Done output={values} back={back} pending={pending} />
    ),
  },
];

export default function Subflow() {
  return <Formity<Schema> flow={flow} />;
}
