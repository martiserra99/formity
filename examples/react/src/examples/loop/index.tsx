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
    s.Form<{ technologies: string[] }>,
    s.Variables<{
      i: number;
      ratings: { technology: string; rating: string }[];
    }>,
    s.Loop<
      [
        s.Variables<{ technology: string }>,
        s.Form<{ rating: string }>,
        s.Variables<{
          i: number;
          ratings: { technology: string; rating: string }[];
        }>,
      ]
    >,
    s.Submit<{ ratings: { technology: string; rating: string }[] }>,
    s.View,
  ];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({
        technologies: [[], []],
      }),
      render: (args) => (
        <Form
          key="technologies"
          defaultValues={args.fields}
          resolver={zodResolver(
            z.object({
              technologies: z.array(z.string()).nonempty("Pick at least one"),
            }),
          )}
          heading="Which technologies do you use?"
          content={[
            {
              type: "multi-select",
              name: "technologies",
              label: "Technologies",
              options: [
                { value: "React", label: "React" },
                { value: "Vue", label: "Vue" },
                { value: "Svelte", label: "Svelte" },
                { value: "Angular", label: "Angular" },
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
    variables: () => ({ i: 0, ratings: [] }),
  },
  {
    loop: {
      while: (values) => values.i < values.technologies.length,
      do: [
        {
          variables: (values) => ({
            technology: values.technologies[values.i]!,
          }),
        },
        {
          form: {
            // The key keeps a different rating for each technology.
            fields: (values) => ({
              rating: ["", [values.technology]],
            }),
            render: (args) => (
              <Form
                key={args.values.technology}
                defaultValues={args.fields}
                resolver={zodResolver(
                  z.object({
                    rating: z.string().nonempty("Required"),
                  }),
                )}
                heading={`How well do you know ${args.values.technology}?`}
                content={[
                  {
                    type: "select",
                    name: "rating",
                    label: "Rating",
                    placeholder: "Select an option",
                    options: [
                      { value: "beginner", label: "Beginner" },
                      { value: "intermediate", label: "Intermediate" },
                      { value: "advanced", label: "Advanced" },
                    ],
                  },
                ]}
                buttons={{
                  back: "Back",
                  next:
                    args.values.i === args.values.technologies.length - 1
                      ? "Submit"
                      : "Next",
                }}
                back={args.back}
                next={args.next}
                pending={args.pending}
              />
            ),
          },
        },
        {
          variables: (values) => ({
            i: values.i + 1,
            ratings: [
              ...values.ratings,
              { technology: values.technology, rating: values.rating },
            ],
          }),
        },
      ],
    },
  },
  {
    submit: (values) => ({ ratings: values.ratings }),
  },
  {
    view: (args) => (
      <Done
        output={args.values.ratings}
        back={args.back}
        pending={args.pending}
      />
    ),
  },
];

export default function Loop() {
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
