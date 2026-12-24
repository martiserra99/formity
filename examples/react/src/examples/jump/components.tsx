import type { Jump, Next } from "@formity/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form, type StepProps } from "@/components/form";
import { Review } from "@/components/review";

type EditProps<T extends Record<string, unknown>> = StepProps<T> & {
  values: { editing: boolean };
  jump: Jump<"review", T>;
};

export function PersonalDetails({
  fields,
  back,
  next,
  pending,
  values,
  jump,
}: EditProps<{ name: string; email: string }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          name: z.string().trim().nonempty("Enter your name"),
          email: z.string().trim().pipe(z.email("Enter a valid email address")),
        }),
      )}
      heading="Tell us about yourself"
      content={[
        {
          type: "input",
          name: "name",
          label: "Name",
          placeholder: "Your name",
        },
        {
          type: "input",
          name: "email",
          label: "Email",
          placeholder: "Your email",
        },
      ]}
      buttons={{
        back: values.editing ? "Back" : null,
        next: values.editing ? "Save" : "Next",
      }}
      back={back}
      next={(fields) => {
        if (values.editing) {
          return jump("review", fields);
        }
        return next(fields);
      }}
      pending={pending}
    />
  );
}

export function WorkDetails({
  fields,
  back,
  next,
  pending,
  values,
  jump,
}: EditProps<{ company: string; role: string }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          company: z.string().trim().nonempty("Enter your company name"),
          role: z.string().trim().nonempty("Enter your role"),
        }),
      )}
      heading="Tell us about your work"
      content={[
        {
          type: "input",
          name: "company",
          label: "Company",
          placeholder: "Your company",
        },
        {
          type: "input",
          name: "role",
          label: "Role",
          placeholder: "Your role",
        },
      ]}
      buttons={{
        back: "Back",
        next: values.editing ? "Save" : "Next",
      }}
      back={back}
      next={(fields) => {
        if (values.editing) {
          return jump("review", fields);
        }
        return next(fields);
      }}
      pending={pending}
    />
  );
}

export function ReviewAnswers({
  values,
  jump,
  next,
  pending,
}: {
  values: { name: string; email: string; company: string; role: string };
  jump: Jump<"personal" | "work">;
  next: Next;
  pending: boolean;
}) {
  return (
    <Review
      heading="Review your answers"
      content={[
        {
          title: "Yourself",
          rows: [
            { label: "Name", value: values.name },
            { label: "Email", value: values.email },
          ],
          onEdit: () => jump("personal"),
        },
        {
          title: "Work",
          rows: [
            { label: "Company", value: values.company },
            { label: "Role", value: values.role },
          ],
          onEdit: () => jump("work"),
        },
      ]}
      button="Submit"
      next={next}
      pending={pending}
    />
  );
}
