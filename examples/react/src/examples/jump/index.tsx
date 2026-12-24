import type { ReactNode } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import { PersonalDetails, WorkDetails, ReviewAnswers } from "./components";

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
    s.Variables<{ editing: boolean }>,
    s.Jump<{
      id: "review";
      at: s.View;
    }>,
    s.Submit<{ name: string; email: string; company: string; role: string }>,
    s.View,
  ];
  inputs: {
    name: string;
    email: string;
    company: string;
    role: string;
    editing: boolean;
  };
};

// A jump can be reached from any step, so the values need a default.
const inputs: Schema["inputs"] = {
  name: "",
  email: "",
  company: "",
  role: "",
  editing: false,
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
    // From here on, the forms are reached with the edit buttons.
    variables: () => ({ editing: true }),
  },
  {
    jump: {
      id: "review",
      at: {
        view: (args) => <ReviewAnswers {...args} />,
      },
    },
  },
  {
    submit: (values) => answers(values),
  },
  {
    view: ({ values, back, pending }) => (
      <Done output={answers(values)} back={back} pending={pending} />
    ),
  },
];

/** The values without `editing`, which is only used by the flow. */
function answers(values: Schema["inputs"]) {
  return {
    name: values.name,
    email: values.email,
    company: values.company,
    role: values.role,
  };
}

export default function Jump() {
  return (
    <Formity<Schema>
      flow={flow}
      inputs={inputs}
      onSubmit={async (output) => {
        console.log(output);
        // Simulate a network request.
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }}
    />
  );
}
