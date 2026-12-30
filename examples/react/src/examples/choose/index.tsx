import type { ReactNode } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
import { send } from "@/lib/send";
import {
  Topic,
  Billing,
  Technical,
  Other,
  type SupportTopic,
} from "./components";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ topic: SupportTopic }>,
    s.Choose<{
      branches: [
        [s.Form<{ invoice: string; description: string }>, s.Action<void>],
        [s.Form<{ device: string; description: string }>, s.Action<void>],
      ];
      default: [s.Form<{ description: string }>, s.Action<void>];
    }>,
    s.View,
  ];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({ topic: ["billing", []] }),
      render: (args) => <Topic {...args} />,
    },
  },
  {
    choose: {
      branches: [
        {
          case: (values) => values.topic === "billing",
          then: [
            {
              form: {
                fields: () => ({ invoice: ["", []], description: ["", []] }),
                render: (args) => <Billing {...args} />,
              },
            },
            {
              action: ({ invoice, description }) =>
                send({
                  topic: "billing",
                  invoice,
                  description,
                }),
            },
          ],
        },
        {
          case: (values) => values.topic === "technical",
          then: [
            {
              form: {
                fields: () => ({ device: ["", []], description: ["", []] }),
                render: (args) => <Technical {...args} />,
              },
            },
            {
              action: ({ device, description }) =>
                send({
                  topic: "technical",
                  device,
                  description,
                }),
            },
          ],
        },
      ],
      default: [
        {
          form: {
            fields: () => ({ description: ["", []] }),
            render: (args) => <Other {...args} />,
          },
        },
        { action: ({ description }) => send({ topic: "other", description }) },
      ],
    },
  },
  {
    view: ({ values, back, pending }) => (
      <Done output={values} back={back} pending={pending} />
    ),
  },
];

export default function Choose() {
  return <Formity<Schema> flow={flow} />;
}
