import { z } from "zod";

export type Steps = {
  personal: { name: string; email: string };
  work: { company: string; role: string };
  preferences: { language: string; theme: string };
};

export type StepId = keyof Steps;

export const schemas = {
  personal: z.object({
    name: z.string().trim().nonempty("Enter your name"),
    email: z.string().trim().pipe(z.email("Enter a valid email address")),
  }),
  work: z.object({
    company: z.string().trim().nonempty("Enter your company name"),
    role: z.string().trim().nonempty("Enter your role"),
  }),
  preferences: z.object({
    language: z.string().nonempty("Select a language"),
    theme: z.string().nonempty("Select a theme"),
  }),
};

export const steps: { id: StepId; title: string }[] = [
  { id: "personal", title: "Yourself" },
  { id: "work", title: "Work" },
  { id: "preferences", title: "Preferences" },
];

/** How many steps are valid from the first one, until one that is not. */
export function completed(values: Steps): number {
  const index = steps.findIndex((step) => {
    return !schemas[step.id].safeParse(values[step.id]).success;
  });
  if (index === -1) {
    return steps.length;
  }
  return index;
}
