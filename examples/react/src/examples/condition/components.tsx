import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form, type StepProps } from "@/components/form";

export function AccountType({
  fields,
  back,
  next,
  pending,
}: StepProps<{ kind: "personal" | "company" }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({ kind: z.enum(["personal", "company"]) }),
      )}
      heading="Choose your account type"
      content={[
        {
          type: "select",
          name: "kind",
          label: "Account type",
          placeholder: "Select an account type",
          options: [
            { value: "personal", label: "Personal" },
            { value: "company", label: "Company" },
          ],
        },
      ]}
      buttons={{ back: null, next: "Next" }}
      back={back}
      next={next}
      pending={pending}
    />
  );
}

export function PersonalDetails({
  fields,
  back,
  next,
  pending,
}: StepProps<{ name: string }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({ name: z.string().trim().nonempty("Enter your name") }),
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
      buttons={{ back: "Back", next: "Submit" }}
      back={back}
      next={next}
      pending={pending}
    />
  );
}

export function CompanyDetails({
  fields,
  back,
  next,
  pending,
}: StepProps<{ company: string }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          company: z.string().trim().nonempty("Enter your company name"),
        }),
      )}
      heading="What is your company name?"
      content={[
        {
          type: "input",
          name: "company",
          label: "Company name",
          placeholder: "Your company name",
        },
      ]}
      buttons={{ back: "Back", next: "Submit" }}
      back={back}
      next={next}
      pending={pending}
    />
  );
}
