import type { ReactNode } from "react";
import type { Subflow, s } from "@formity/react";

import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form } from "@/components/form";

export type AddressSchema = {
  render: ReactNode;
  struct: [
    s.Form<{ country: string; city: string }>,
    s.Form<{ street: string; postalCode: string }>,
  ];
  values: { name: string };
};

export const address: Subflow<AddressSchema> = [
  {
    form: {
      fields: () => ({
        country: ["", []],
        city: ["", []],
      }),
      render: (args) => (
        <Form
          key="city"
          defaultValues={args.fields}
          resolver={zodResolver(
            z.object({
              country: z.string().nonempty("Required"),
              city: z.string().nonempty("Required"),
            }),
          )}
          heading={`Where do you live, ${args.values.name}?`}
          content={[
            {
              type: "input",
              name: "country",
              label: "Country",
              placeholder: "Your country",
            },
            {
              type: "input",
              name: "city",
              label: "City",
              placeholder: "Your city",
            },
          ]}
          buttons={{ back: "Back", next: "Next" }}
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
        street: ["", []],
        postalCode: ["", []],
      }),
      render: (args) => (
        <Form
          key="street"
          defaultValues={args.fields}
          resolver={zodResolver(
            z.object({
              street: z.string().nonempty("Required"),
              postalCode: z.string().nonempty("Required"),
            }),
          )}
          heading={`What is your address in ${args.values.city}?`}
          content={[
            {
              type: "input",
              name: "street",
              label: "Street",
              placeholder: "Your street",
            },
            {
              type: "input",
              name: "postalCode",
              label: "Postal code",
              placeholder: "Your postal code",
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
];
