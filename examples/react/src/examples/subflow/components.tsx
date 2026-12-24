import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form, type StepProps } from "@/components/form";

export function Name({
  fields,
  back,
  next,
  pending,
}: StepProps<{ name: string }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          name: z.string().trim().nonempty("Enter your name"),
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
      back={back}
      next={next}
      pending={pending}
    />
  );
}

export function Location({
  fields,
  back,
  next,
  pending,
  values,
}: StepProps<{ country: string; city: string }> & {
  values: { name: string };
}) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          country: z.string().trim().nonempty("Enter your country"),
          city: z.string().trim().nonempty("Enter your city"),
        }),
      )}
      heading={`Where do you live, ${values.name}?`}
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
      back={back}
      next={next}
      pending={pending}
    />
  );
}

export function StreetAddress({
  fields,
  back,
  next,
  pending,
  values,
}: StepProps<{ street: string; postalCode: string }> & {
  values: { city: string };
}) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          street: z.string().trim().nonempty("Enter your street"),
          postalCode: z.string().trim().nonempty("Enter your postal code"),
        }),
      )}
      heading={`What is your address in ${values.city}?`}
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
      back={back}
      next={next}
      pending={pending}
    />
  );
}
