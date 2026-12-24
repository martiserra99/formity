import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form, type StepProps } from "@/components/form";

export function PersonalDetails({
  fields,
  back,
  next,
  pending,
}: StepProps<{ name: string; surname: string; age: number }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          name: z.string().trim().nonempty("Enter your name"),
          surname: z.string().trim().nonempty("Enter your surname"),
          age: z
            .number({ error: "Enter your age" })
            .int("Enter a whole number")
            .min(18, "You must be at least 18")
            .max(99, "Enter an age of 99 or less"),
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
      back={back}
      next={next}
      pending={pending}
    />
  );
}

export function DeveloperStatus({
  fields,
  back,
  next,
  pending,
}: StepProps<{ softwareDeveloper: string }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          softwareDeveloper: z.string().nonempty("Select yes or no"),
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
      back={back}
      next={next}
      pending={pending}
    />
  );
}
