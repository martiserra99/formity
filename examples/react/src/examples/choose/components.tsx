import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form, type StepProps } from "@/components/form";

const topic = z.enum(["billing", "technical", "other"]);
export type SupportTopic = z.infer<typeof topic>;

export function Topic({
  fields,
  back,
  next,
  pending,
}: StepProps<{ topic: SupportTopic }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(z.object({ topic }))}
      heading="What do you need help with?"
      content={[
        {
          type: "select",
          name: "topic",
          label: "Support topic",
          placeholder: "Select a topic",
          options: [
            { value: "billing", label: "Billing" },
            { value: "technical", label: "Technical support" },
            { value: "other", label: "Other" },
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

const description = z
  .string()
  .trim()
  .nonempty("Describe what you need help with");
const descriptionField = {
  type: "textarea",
  name: "description",
  label: "Description",
  placeholder: "How can we help?",
} as const;

export function Billing({
  fields,
  back,
  next,
  pending,
}: StepProps<{ invoice: string; description: string }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          invoice: z.string().trim().nonempty("Enter your invoice number"),
          description,
        }),
      )}
      heading="Tell us about your bill"
      content={[
        {
          type: "input",
          name: "invoice",
          label: "Invoice number",
          placeholder: "Your invoice number",
        },
        descriptionField,
      ]}
      buttons={{ back: "Back", next: "Submit" }}
      back={back}
      next={next}
      pending={pending}
    />
  );
}

export function Technical({
  fields,
  back,
  next,
  pending,
}: StepProps<{ device: string; description: string }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          device: z.string().trim().nonempty("Enter your device model"),
          description,
        }),
      )}
      heading="Tell us about the technical issue"
      content={[
        {
          type: "input",
          name: "device",
          label: "Device model",
          placeholder: "Your device model",
        },
        descriptionField,
      ]}
      buttons={{ back: "Back", next: "Submit" }}
      back={back}
      next={next}
      pending={pending}
    />
  );
}

export function Other({
  fields,
  back,
  next,
  pending,
}: StepProps<{ description: string }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(z.object({ description }))}
      heading="Tell us about your request"
      content={[descriptionField]}
      buttons={{ back: "Back", next: "Submit" }}
      back={back}
      next={next}
      pending={pending}
    />
  );
}
