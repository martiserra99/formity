import type { ReactNode } from "react";
import { useState } from "react";
import { Formity, type Flow, type s, type State } from "@formity/react";

import { Done } from "@/components/done";
import * as storage from "./storage";
import { type Params, Name, About } from "./components";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ name: string; surname: string }>,
    s.Form<{ city: string; about: string }>,
    s.Submit<{ name: string; surname: string; city: string; about: string }>,
    s.View,
  ];
  params: Params;
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({
        name: ["", []],
        surname: ["", []],
      }),
      render: (args) => <Name {...args} />,
    },
  },
  {
    form: {
      fields: () => ({
        city: ["", []],
        about: ["", []],
      }),
      render: (args) => <About {...args} />,
    },
  },
  {
    submit: (values) => values,
  },
  {
    view: ({ values, back, pending }) => (
      <Done output={values} back={back} pending={pending} />
    ),
  },
];

export default function StateExample() {
  const [saved, setSaved] = useState(storage.read);
  const [warning, setWarning] = useState("");
  const [loads, setLoads] = useState(0);

  function onSave(state: State) {
    setWarning(
      storage.write(state)
        ? ""
        : "Progress is available only until you leave or reload this page.",
    );
    setSaved(state);
  }

  function onLoad() {
    setLoads((loads) => loads + 1);
  }

  function onClear() {
    setWarning(
      storage.write(null)
        ? ""
        : "Could not clear browser storage. Older progress may return after a reload.",
    );
    setSaved(null);
  }

  return (
    <>
      {warning && (
        <p
          role="status"
          className="mx-auto mb-6 max-w-118 text-[17px] font-medium text-warning"
        >
          {warning}
        </p>
      )}
      <Formity<Schema>
        flow={flow}
        params={{ saved, loads, onSave, onLoad, onClear }}
        // It is only used in the first render, to resume after a reload.
        initialState={saved === null ? undefined : saved}
        onSubmit={async (output) => {
          console.log(output);
          // Simulate a network request.
          await new Promise((resolve) => setTimeout(resolve, 1000));
        }}
      />
    </>
  );
}
