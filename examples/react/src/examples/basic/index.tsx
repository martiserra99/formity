import type { ReactNode } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import { PersonalDetails, DeveloperStatus } from "./components";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ name: string; surname: string; age: number }>,
    s.Form<{ softwareDeveloper: string }>,
    s.Submit<{
      name: string;
      surname: string;
      age: number;
      softwareDeveloper: string;
    }>,
    s.View,
  ];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({
        name: ["", []],
        surname: ["", []],
        age: [20, []],
      }),
      render: (args) => <PersonalDetails {...args} />,
    },
  },
  {
    form: {
      fields: () => ({ softwareDeveloper: ["", []] }),
      render: (args) => <DeveloperStatus {...args} />,
    },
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

export default function Basic() {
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
