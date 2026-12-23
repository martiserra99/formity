import { z } from "zod";

export type Steps = {
  personal: { name: string; email: string };
  work: { company: string; role: string };
  preferences: { language: string; theme: string };
};

export type StepId = keyof Steps;

export const schemas = {
  personal: z.object({
    name: z.string().nonempty("Required"),
    email: z.email("Invalid email"),
  }),
  work: z.object({
    company: z.string().nonempty("Required"),
    role: z.string().nonempty("Required"),
  }),
  preferences: z.object({
    language: z.string().nonempty("Required"),
    theme: z.string().nonempty("Required"),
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
