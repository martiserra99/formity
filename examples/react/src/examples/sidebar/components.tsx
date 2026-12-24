import type { Jump } from "@formity/react";
import { zodResolver } from "@hookform/resolvers/zod";

import { Form, type StepProps } from "@/components/form";
import { Layout } from "./layout";
import { schemas, type Steps, type StepId } from "./steps";

export type Params = {
  /** The values of all the forms, updated as the user types. */
  values: Steps;
  onChange: (values: Partial<Steps>) => void;
};

type SidebarProps<K extends StepId> = StepProps<Steps[K]> & {
  params: Params;
  jump: Jump<StepId, Steps[K]>;
};

export function PersonalDetails({
  fields,
  back,
  next,
  pending,
  params,
  jump,
}: SidebarProps<"personal">) {
  return (
    <Layout
      current="personal"
      values={params.values}
      jump={(id) =>
        jump(
          id,
          schemas.personal.safeParse(params.values.personal).data ??
            params.values.personal,
        )
      }
      pending={pending}
    >
      <Form
        defaultValues={fields}
        resolver={zodResolver(schemas.personal)}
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
        buttons={{ back: null, next: "Next" }}
        back={back}
        next={next}
        pending={pending}
        onChange={(fields) => params.onChange({ personal: fields })}
      />
    </Layout>
  );
}

export function WorkDetails({
  fields,
  next,
  pending,
  params,
  jump,
}: SidebarProps<"work">) {
  return (
    <Layout
      current="work"
      values={params.values}
      jump={(id) =>
        jump(
          id,
          schemas.work.safeParse(params.values.work).data ?? params.values.work,
        )
      }
      pending={pending}
    >
      <Form
        defaultValues={fields}
        resolver={zodResolver(schemas.work)}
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
        buttons={{ back: "Back", next: "Next" }}
        // With `jump`, the answers changed later are kept. With `back`, the flow
        // would continue from the values of the first visit.
        back={(fields) =>
          jump("personal", schemas.work.safeParse(fields).data ?? fields)
        }
        next={next}
        pending={pending}
        onChange={(fields) => params.onChange({ work: fields })}
      />
    </Layout>
  );
}

export function Preferences({
  fields,
  next,
  pending,
  params,
  jump,
}: SidebarProps<"preferences">) {
  return (
    <Layout
      current="preferences"
      values={params.values}
      jump={(id) => jump(id, params.values.preferences)}
      pending={pending}
    >
      <Form
        defaultValues={fields}
        resolver={zodResolver(schemas.preferences)}
        heading="Choose your preferences"
        content={[
          {
            type: "select",
            name: "language",
            label: "Language",
            placeholder: "Select an option",
            options: [
              { value: "english", label: "English" },
              { value: "catalan", label: "Catalan" },
              { value: "spanish", label: "Spanish" },
            ],
          },
          {
            type: "select",
            name: "theme",
            label: "Theme",
            placeholder: "Select an option",
            options: [
              { value: "light", label: "Light" },
              { value: "dark", label: "Dark" },
            ],
          },
        ]}
        buttons={{ back: "Back", next: "Submit" }}
        back={(fields) => jump("work", fields)}
        next={next}
        pending={pending}
        onChange={(fields) => params.onChange({ preferences: fields })}
      />
    </Layout>
  );
}
