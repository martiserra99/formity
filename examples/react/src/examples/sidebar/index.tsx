import type { ReactNode } from "react";
import type { Flow, OnSubmit, SubmitOutput, s } from "@formity/react";
import type { Steps } from "./steps";

import { useCallback, useState } from "react";
import { Formity } from "@formity/react";
import { zodResolver } from "@hookform/resolvers/zod";

import { Done } from "@/components/done";
import { Form } from "@/components/form";

import { Layout } from "./layout";
import { schemas } from "./steps";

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
  params: {
    /** The values of all the forms, updated as the user types. */
    values: Steps;
    onChange: (values: Partial<Steps>) => void;
  };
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
          render: (args) => (
            <Layout
              current="personal"
              values={args.params.values}
              jump={(id) => args.jump(id, args.params.values.personal)}
              pending={args.pending}
            >
              <Form
                key="personal"
                defaultValues={args.fields}
                resolver={zodResolver(schemas.personal)}
                heading="Tell us about yourself"
                content={[
                  {
                    type: "input",
                    name: "name",
                    label: "Name",
                    placeholder: "Your name",
                  },
                  {
                    type: "input",
                    name: "email",
                    label: "Email",
                    placeholder: "Your email",
                  },
                ]}
                buttons={{ back: null, next: "Next" }}
                back={args.back}
                next={args.next}
                pending={args.pending}
                onChange={(fields) =>
                  args.params.onChange({ personal: fields })
                }
              />
            </Layout>
          ),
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
          render: (args) => (
            <Layout
              current="work"
              values={args.params.values}
              jump={(id) => args.jump(id, args.params.values.work)}
              pending={args.pending}
            >
              <Form
                key="work"
                defaultValues={args.fields}
                resolver={zodResolver(schemas.work)}
                heading="Tell us about your work"
                content={[
                  {
                    type: "input",
                    name: "company",
                    label: "Company",
                    placeholder: "Your company",
                  },
                  {
                    type: "input",
                    name: "role",
                    label: "Role",
                    placeholder: "Your role",
                  },
                ]}
                buttons={{ back: "Back", next: "Next" }}
                // With `jump`, the answers changed later are kept. With `back`, the flow
                // would continue from the values of the first visit.
                back={(fields) => args.jump("personal", fields)}
                next={args.next}
                pending={args.pending}
                onChange={(fields) => args.params.onChange({ work: fields })}
              />
            </Layout>
          ),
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
          render: (args) => (
            <Layout
              current="preferences"
              values={args.params.values}
              jump={(id) => args.jump(id, args.params.values.preferences)}
              pending={args.pending}
            >
              <Form
                key="preferences"
                defaultValues={args.fields}
                resolver={zodResolver(schemas.preferences)}
                heading="Choose your preferences"
                content={[
                  {
                    type: "select",
                    name: "language",
                    label: "Language",
                    placeholder: "Select an option",
                    options: [
                      { value: "english", label: "English" },
                      { value: "catalan", label: "Catalan" },
                      { value: "spanish", label: "Spanish" },
                    ],
                  },
                  {
                    type: "select",
                    name: "theme",
                    label: "Theme",
                    placeholder: "Select an option",
                    options: [
                      { value: "light", label: "Light" },
                      { value: "dark", label: "Dark" },
                    ],
                  },
                ]}
                buttons={{ back: "Back", next: "Submit" }}
                back={(fields) => args.jump("work", fields)}
                next={args.next}
                pending={args.pending}
                onChange={(fields) =>
                  args.params.onChange({ preferences: fields })
                }
              />
            </Layout>
          ),
        },
      },
    },
  },
  {
    submit: (values) => values,
  },
  {
    view: (args) => (
      <Done output={args.values} back={args.back} pending={args.pending} />
    ),
  },
];

export default function Sidebar() {
  const [values, setValues] = useState<Steps>({
    personal: { name: "", email: "" },
    work: { company: "", role: "" },
    preferences: { language: "", theme: "" },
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

  function onChange(changed: Partial<Steps>) {
    setValues((values) => ({ ...values, ...changed }));
  }

  return (
    <Formity<Schema>
      flow={flow}
      inputs={inputs}
      params={{ values, onChange }}
      onSubmit={onSubmit}
    />
  );
}
