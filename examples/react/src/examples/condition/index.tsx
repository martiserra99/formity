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
    s.Form<{ softwareDeveloper: string }>,
    s.Condition<{
      then: [
        s.Form<{ expertise: string }>,
        s.Submit<{ softwareDeveloper: string; expertise: string }>,
        s.View,
      ];
      else: [
        s.Form<{ interested: string }>,
        s.Submit<{ softwareDeveloper: string; interested: string }>,
        s.View,
      ];
    }>,
  ];
};

const flow: Flow<Schema> = [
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
          buttons={{ back: null, next: "Next" }}
          back={args.back}
          next={args.next}
          pending={args.pending}
        />
      ),
    },
  },
  {
    condition: {
      if: (values) => values.softwareDeveloper === "yes",
      then: [
        {
          form: {
            fields: () => ({
              expertise: ["", []],
            }),
            render: (args) => (
              <Form
                key="expertise"
                defaultValues={args.fields}
                resolver={zodResolver(
                  z.object({
                    expertise: z.string().nonempty("Required"),
                  }),
                )}
                heading="What is your area of expertise?"
                content={[
                  {
                    type: "select",
                    name: "expertise",
                    label: "Expertise",
                    placeholder: "Select an option",
                    options: [
                      { value: "frontend", label: "Frontend development" },
                      { value: "backend", label: "Backend development" },
                      { value: "mobile", label: "Mobile development" },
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
            <Done
              output={args.values}
              back={args.back}
              pending={args.pending}
            />
          ),
        },
      ],
      else: [
        {
          form: {
            fields: () => ({
              interested: ["", []],
            }),
            render: (args) => (
              <Form
                key="interested"
                defaultValues={args.fields}
                resolver={zodResolver(
                  z.object({
                    interested: z.string().nonempty("Required"),
                  }),
                )}
                heading="Are you interested in learning how to code?"
                content={[
                  {
                    type: "select",
                    name: "interested",
                    label: "Interested",
                    placeholder: "Select an option",
                    options: [
                      { value: "yes", label: "Yes, I am interested." },
                      { value: "no", label: "No, it is not for me." },
                      { value: "maybe", label: "Maybe, I am not sure." },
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
            <Done
              output={args.values}
              back={args.back}
              pending={args.pending}
            />
          ),
        },
      ],
    },
  },
];

export default function Condition() {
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
