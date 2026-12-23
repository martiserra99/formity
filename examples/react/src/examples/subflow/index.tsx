import type { ReactNode } from "react";
import type { Flow, OnSubmit, SubmitOutput, s } from "@formity/react";
import type { AddressSchema } from "./address";

import { useCallback } from "react";
import { Formity } from "@formity/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Done } from "@/components/done";
import { Form } from "@/components/form";

import { address } from "./address";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ name: string }>,
    s.Subflow<AddressSchema>,
    s.Submit<{
      name: string;
      country: string;
      city: string;
      street: string;
      postalCode: string;
    }>,
    s.View,
  ];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({
        name: ["", []],
      }),
      render: (args) => (
        <Form
          key="name"
          defaultValues={args.fields}
          resolver={zodResolver(
            z.object({
              name: z.string().nonempty("Required"),
            }),
          )}
          heading="What is your name?"
          content={[
            {
              type: "input",
              name: "name",
              label: "Name",
              placeholder: "Your name",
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
    subflow: address,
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

export default function Subflow() {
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
