import type { ReactNode } from "react";
import type { Flow, OnSubmit, SubmitOutput, s } from "@formity/react";

import { useCallback } from "react";
import { Formity } from "@formity/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Done } from "@/components/done";
import { Form } from "@/components/form";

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
      render: (args) => (
        <Form
          key="yourself"
          defaultValues={args.fields}
          resolver={zodResolver(
            z.object({
              name: z.string().nonempty("Required"),
              surname: z.string().nonempty("Required"),
              age: z.number().min(18, "Min. 18").max(99, "Max. 99"),
            }),
          )}
          heading="Tell us about yourself"
          content={[
            {
              type: "columns",
              columns: [
                {
                  type: "input",
                  name: "name",
                  label: "Name",
                  placeholder: "Your name",
                },
                {
                  type: "input",
                  name: "surname",
                  label: "Surname",
                  placeholder: "Your surname",
                },
              ],
            },
            {
              type: "number",
              name: "age",
              label: "Age",
              placeholder: "Your age",
            },
          ]}
          buttons={{ back: null, next: "Next" }}
          back={args.back}
          next={args.next}
          pending={args.pending}
        />
      ),
    },
  },
  {
    form: {
      fields: () => ({
        softwareDeveloper: ["", []],
      }),
      render: (args) => (
        <Form
          key="softwareDeveloper"
          defaultValues={args.fields}
          resolver={zodResolver(
            z.object({
              softwareDeveloper: z.string().nonempty("Required"),
            }),
          )}
          heading="Are you a software developer?"
          content={[
            {
              type: "select",
              name: "softwareDeveloper",
              label: "Software Developer",
              placeholder: "Select an option",
              options: [
                { value: "yes", label: "Yes" },
                { value: "no", label: "No" },
              ],
            },
          ]}
          buttons={{ back: "Back", next: "Submit" }}
          back={args.back}
          next={args.next}
          pending={args.pending}
        />
      ),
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

export default function Basic() {
  const onSubmit = useCallback<OnSubmit<Schema>>(
    async (output: SubmitOutput<Schema>) => {
      // Show output in the console
      console.log(output);

      // Simulate a network request
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
    [],
  );

  return <Formity<Schema> flow={flow} onSubmit={onSubmit} />;
}
