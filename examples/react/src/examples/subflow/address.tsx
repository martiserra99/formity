import type { ReactNode } from "react";
import type { Subflow, s } from "@formity/react";
import { Location, StreetAddress } from "./components";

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
      render: (args) => <Location {...args} />,
    },
  },
  {
    form: {
      fields: () => ({
        street: ["", []],
        postalCode: ["", []],
      }),
      render: (args) => <StreetAddress {...args} />,
    },
  },
];
