import type { ReactNode } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import { Technologies, Rating } from "./components";

type TechnologyRating = { technology: string; rating: string };

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ technologies: string[] }>,
    s.Variables<{
      i: number;
      ratings: TechnologyRating[];
    }>,
    s.Loop<
      [
        s.Variables<{ technology: string }>,
        s.Form<{ rating: string }>,
        s.Variables<{
          i: number;
          ratings: TechnologyRating[];
        }>,
      ]
    >,
    s.Submit<{ ratings: TechnologyRating[] }>,
    s.View,
  ];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({ technologies: [[], []] }),
      render: (args) => <Technologies {...args} />,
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
            render: (args) => <Rating {...args} />,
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
    view: ({ values, back, pending }) => (
      <Done
        output={{ ratings: values.ratings }}
        back={back}
        pending={pending}
      />
    ),
  },
];

export default function Loop() {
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
