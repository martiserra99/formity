import type { ReactNode } from "react";
import type {
  Flow,
  OnSubmit,
  Replace,
  State,
  SubmitOutput,
  s,
} from "@formity/react";
import type { ExtraButton } from "@/components/form";

import { useCallback, useState } from "react";
import { Formity } from "@formity/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Done } from "@/components/done";
import { Form } from "@/components/form";

import * as storage from "./storage";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ name: string; surname: string }>,
    s.Form<{ city: string; about: string }>,
    s.Submit<{ name: string; surname: string; city: string; about: string }>,
    s.View,
  ];
  params: {
    saved: State | null;
    /** How many times the progress has been loaded. */
    loads: number;
    onSave: (state: State) => void;
    onLoad: () => void;
    onClear: () => void;
  };
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({
        name: ["", []],
        surname: ["", []],
      }),
      render: (args) => (
        <Form
          // It changes on each load, so that the inputs show the loaded fields.
          key={`name-${args.params.loads}`}
          defaultValues={args.fields}
          resolver={zodResolver(
            z.object({
              name: z.string().nonempty("Required"),
              surname: z.string().nonempty("Required"),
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
      ),
    },
  },
  {
    form: {
      fields: () => ({
        city: ["", []],
        about: ["", []],
      }),
      render: (args) => (
        <Form
          key={`about-${args.params.loads}`}
          defaultValues={args.fields}
          resolver={zodResolver(
            z.object({
              city: z.string().nonempty("Required"),
              about: z.string().nonempty("Required"),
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
      ),
    },
  },
  {
    submit: (values) => values,
  },
  {
    view: (args) => (
      <Done output={args.values} back={args.back} pending={args.pending} />
    ),
  },
];

/** The buttons to save, load and clear the progress from any of the forms. */
function progressButtons<T extends Record<string, unknown>>(args: {
  params: Schema["params"];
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

export default function StateExample() {
  const [saved, setSaved] = useState(storage.read);
  const [loads, setLoads] = useState(0);

  const onSubmit = useCallback<OnSubmit<Schema>>(
    async (output: SubmitOutput<Schema>) => {
      // Show output in the console
      console.log(output);

      // Simulate a network request
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
    [],
  );

  function onSave(state: State) {
    storage.write(state);
    setSaved(state);
  }

  function onLoad() {
    setLoads((loads) => loads + 1);
  }

  function onClear() {
    storage.clear();
    setSaved(null);
  }

  return (
    <Formity<Schema>
      flow={flow}
      params={{ saved, loads, onSave, onLoad, onClear }}
      // It is only used in the first render, to resume after a reload.
      initialState={saved === null ? undefined : saved}
      onSubmit={onSubmit}
    />
  );
}
