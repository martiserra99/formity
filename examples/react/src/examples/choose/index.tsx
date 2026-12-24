import type { ReactNode } from "react";
import { Formity, type Flow, type s } from "@formity/react";

import { Done } from "@/components/done";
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
        [
          s.Form<{ invoice: string; description: string }>,
          s.Submit<{ topic: "billing"; invoice: string; description: string }>,
        ],
        [
          s.Form<{ device: string; description: string }>,
          s.Submit<{ topic: "technical"; device: string; description: string }>,
        ],
      ];
      default: [
        s.Form<{ description: string }>,
        s.Submit<{ topic: "other"; description: string }>,
      ];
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
              submit: ({ invoice, description }) => ({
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
              submit: ({ device, description }) => ({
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
        { submit: ({ description }) => ({ topic: "other", description }) },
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
  return (
    <Formity<Schema>
      flow={flow}
      onSubmit={async (output) => {
        console.log(output);
        // Simulate a network request.
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }}
    />
  );
}
