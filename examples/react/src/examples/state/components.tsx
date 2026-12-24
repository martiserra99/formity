import type { Capture, Replace, State } from "@formity/react";
import type { ExtraButton } from "@/components/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Form, type StepProps } from "@/components/form";

export type Params = {
  saved: State | null;
  /** How many times the progress has been loaded. */
  loads: number;
  onSave: (state: State) => void;
  onLoad: () => void;
  onClear: () => void;
};

type ProgressProps<T extends Record<string, unknown>> = StepProps<T> & {
  params: Params;
  capture: Capture<T>;
  replace: Replace;
};

export function Name(args: ProgressProps<{ name: string; surname: string }>) {
  return (
    <Form
      // It changes on each load, so that the inputs show the loaded fields.
      key={`name-${args.params.loads}`}
      defaultValues={args.fields}
      resolver={zodResolver(
        z.object({
          name: z.string().trim().nonempty("Enter your name"),
          surname: z.string().trim().nonempty("Enter your surname"),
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
        {
          type: "input",
          name: "surname",
          label: "Surname",
          placeholder: "Your surname",
        },
      ]}
      buttons={{ back: null, next: "Next" }}
      back={args.back}
      next={args.next}
      pending={args.pending}
      extraButtons={progressButtons(args)}
    />
  );
}

export function About(args: ProgressProps<{ city: string; about: string }>) {
  return (
    <Form
      key={`about-${args.params.loads}`}
      defaultValues={args.fields}
      resolver={zodResolver(
        z.object({
          city: z.string().trim().nonempty("Enter your city"),
          about: z.string().trim().nonempty("Tell us about yourself"),
        }),
      )}
      heading="Tell us about yourself"
      content={[
        {
          type: "input",
          name: "city",
          label: "City",
          placeholder: "Your city",
        },
        {
          type: "textarea",
          name: "about",
          label: "About you",
          placeholder: "What do you like to do?",
        },
      ]}
      buttons={{ back: "Back", next: "Submit" }}
      back={args.back}
      next={args.next}
      pending={args.pending}
      extraButtons={progressButtons(args)}
    />
  );
}

/** The buttons to save, load and clear the progress from any of the forms. */
function progressButtons<T extends Record<string, unknown>>(args: {
  params: Params;
  capture: (fields: T) => State;
  replace: Replace;
}): ExtraButton<T>[] {
  const saved = args.params.saved;
  return [
    {
      label: "Save progress",
      disabled: false,
      onClick: (fields) => args.params.onSave(args.capture(fields)),
    },
    {
      label: "Load progress",
      disabled: saved === null,
      onClick: () => {
        if (saved !== null) {
          args.replace(saved);
          args.params.onLoad();
        }
      },
    },
    {
      label: "Clear",
      disabled: saved === null,
      onClick: args.params.onClear,
    },
  ];
}
