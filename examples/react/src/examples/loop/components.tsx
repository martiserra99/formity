import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form, type StepProps } from "@/components/form";

export function Technologies({
  fields,
  back,
  next,
  pending,
}: StepProps<{ technologies: string[] }>) {
  return (
    <Form
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          technologies: z
            .array(z.string())
            .nonempty("Pick at least one technology"),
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
      back={back}
      next={next}
      pending={pending}
    />
  );
}

export function Rating({
  fields,
  back,
  next,
  pending,
  values,
}: StepProps<{ rating: string }> & {
  values: { technology: string; technologies: string[]; i: number };
}) {
  return (
    <Form
      key={values.technology}
      defaultValues={fields}
      resolver={zodResolver(
        z.object({
          rating: z.string().nonempty("Select a rating"),
        }),
      )}
      heading={`How well do you know ${values.technology}?`}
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
        next: values.i === values.technologies.length - 1 ? "Submit" : "Next",
      }}
      back={back}
      next={next}
      pending={pending}
    />
  );
}
