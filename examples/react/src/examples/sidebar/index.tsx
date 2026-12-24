import type { ReactNode } from "react";
import { useState } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import type { Steps } from "./steps";
import {
  type Params,
  PersonalDetails,
  WorkDetails,
  Preferences,
} from "./components";

type Schema = {
  render: ReactNode;
  struct: [
    s.Jump<{
      id: "personal";
      at: s.Form<{ name: string; email: string }>;
    }>,
    s.Jump<{
      id: "work";
      at: s.Form<{ company: string; role: string }>;
    }>,
    s.Jump<{
      id: "preferences";
      at: s.Form<{ language: string; theme: string }>;
    }>,
    s.Submit<{
      name: string;
      email: string;
      company: string;
      role: string;
      language: string;
      theme: string;
    }>,
    s.View,
  ];
  inputs: {
    name: string;
    email: string;
    company: string;
    role: string;
    language: string;
    theme: string;
  };
  params: Params;
};

// A jump can be reached from any step, so the values need a default.
const inputs: Schema["inputs"] = {
  name: "",
  email: "",
  company: "",
  role: "",
  language: "",
  theme: "",
};

const flow: Flow<Schema> = [
  {
    jump: {
      id: "personal",
      at: {
        form: {
          fields: () => ({
            name: ["", []],
            email: ["", []],
          }),
          render: (args) => <PersonalDetails {...args} />,
        },
      },
    },
  },
  {
    jump: {
      id: "work",
      at: {
        form: {
          fields: () => ({
            company: ["", []],
            role: ["", []],
          }),
          render: (args) => <WorkDetails {...args} />,
        },
      },
    },
  },
  {
    jump: {
      id: "preferences",
      at: {
        form: {
          fields: () => ({
            language: ["", []],
            theme: ["", []],
          }),
          render: (args) => <Preferences {...args} />,
        },
      },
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

export default function Sidebar() {
  const [values, setValues] = useState<Steps>({
    personal: { name: "", email: "" },
    work: { company: "", role: "" },
    preferences: { language: "", theme: "" },
  });

  function onChange(changed: Partial<Steps>) {
    setValues((values) => ({ ...values, ...changed }));
  }

  return (
    <Formity<Schema>
      flow={flow}
      inputs={inputs}
      params={{ values, onChange }}
      onSubmit={async (output) => {
        console.log(output);
        // Simulate a network request.
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }}
    />
  );
}
