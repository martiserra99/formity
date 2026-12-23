import type { ReactNode } from "react";
import type { Flow, OnSubmit, SubmitOutput, s } from "@formity/react";

import { useCallback } from "react";
import { Formity } from "@formity/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Done } from "@/components/done";
import { Form } from "@/components/form";
import { Review } from "@/components/review";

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
          render: (args) => (
            <Form
              key="personal"
              defaultValues={args.fields}
              resolver={zodResolver(
                z.object({
                  name: z.string().nonempty("Required"),
                  email: z.email("Invalid email"),
                }),
              )}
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
              buttons={{
                back: args.values.editing ? "Back" : null,
                next: args.values.editing ? "Save" : "Next",
              }}
              back={args.back}
              next={(fields) => {
                if (args.values.editing) {
                  return args.jump("review", fields);
                }
                return args.next(fields);
              }}
              pending={args.pending}
            />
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
            <Form
              key="work"
              defaultValues={args.fields}
              resolver={zodResolver(
                z.object({
                  company: z.string().nonempty("Required"),
                  role: z.string().nonempty("Required"),
                }),
              )}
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
              buttons={{
                back: "Back",
                next: args.values.editing ? "Save" : "Next",
              }}
              back={args.back}
              next={(fields) => {
                if (args.values.editing) {
                  return args.jump("review", fields);
                }
                return args.next(fields);
              }}
              pending={args.pending}
            />
          ),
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
        view: (args) => (
          <Review
            heading="Review your answers"
            content={[
              {
                title: "Yourself",
                rows: [
                  { label: "Name", value: args.values.name },
                  { label: "Email", value: args.values.email },
                ],
                onEdit: () => args.jump("personal"),
              },
              {
                title: "Work",
                rows: [
                  { label: "Company", value: args.values.company },
                  { label: "Role", value: args.values.role },
                ],
                onEdit: () => args.jump("work"),
              },
            ]}
            button="Submit"
            next={args.next}
            pending={args.pending}
          />
        ),
      },
    },
  },
  {
    submit: (values) => answers(values),
  },
  {
    view: (args) => (
      <Done
        output={answers(args.values)}
        back={args.back}
        pending={args.pending}
      />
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
  const onSubmit = useCallback<OnSubmit<Schema>>(
    async (output: SubmitOutput<Schema>) => {
      // Show output in the console
      console.log(output);

      // Simulate a network request
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
    [],
  );

  return <Formity<Schema> flow={flow} inputs={inputs} onSubmit={onSubmit} />;
}
