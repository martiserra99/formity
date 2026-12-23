import type { ReactNode } from "react";
import type { Flow, OnSubmit, SubmitOutput, s } from "@formity/react";

import { useCallback } from "react";
import { Formity } from "@formity/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { Done } from "@/components/done";
import { Form } from "@/components/form";

type Schema = {
  render: ReactNode;
  struct: [
    s.Form<{ account: string }>,
    s.Choose<{
      branches: [
        [
          s.Form<{ username: string }>,
          s.Submit<{ account: string; username: string }>,
          s.View,
        ],
        [
          s.Form<{ team: string; members: number }>,
          s.Submit<{ account: string; team: string; members: number }>,
          s.View,
        ],
      ];
      default: [
        s.Form<{ company: string; industry: string }>,
        s.Submit<{ account: string; company: string; industry: string }>,
        s.View,
      ];
    }>,
  ];
};

const flow: Flow<Schema> = [
  {
    form: {
      fields: () => ({
        account: ["", []],
      }),
      render: (args) => (
        <Form
          key="account"
          defaultValues={args.fields}
          resolver={zodResolver(
            z.object({
              account: z.string().nonempty("Required"),
            }),
          )}
          heading="Choose your account"
          content={[
            {
              type: "select",
              name: "account",
              label: "Account",
              placeholder: "Select an option",
              options: [
                { value: "personal", label: "Personal" },
                { value: "team", label: "Team" },
                { value: "company", label: "Company" },
              ],
            },
          ]}
          buttons={{ back: null, next: "Next" }}
          back={args.back}
          next={args.next}
          pending={args.pending}
        />
      ),
    },
  },
  {
    choose: {
      branches: [
        {
          case: (values) => values.account === "personal",
          then: [
            {
              form: {
                fields: () => ({
                  username: ["", []],
                }),
                render: (args) => (
                  <Form
                    key="personal"
                    defaultValues={args.fields}
                    resolver={zodResolver(
                      z.object({
                        username: z.string().nonempty("Required"),
                      }),
                    )}
                    heading="Pick a username"
                    content={[
                      {
                        type: "input",
                        name: "username",
                        label: "Username",
                        placeholder: "Your username",
                      },
                    ]}
                    buttons={{ back: "Back", next: "Submit" }}
                    back={args.back}
                    next={args.next}
                    pending={args.pending}
                  />
                ),
              },
            },
            {
              submit: (values) => values,
            },
            {
              view: (args) => (
                <Done
                  output={args.values}
                  back={args.back}
                  pending={args.pending}
                />
              ),
            },
          ],
        },
        {
          case: (values) => values.account === "team",
          then: [
            {
              form: {
                fields: () => ({
                  team: ["", []],
                  members: [2, []],
                }),
                render: (args) => (
                  <Form
                    key="team"
                    defaultValues={args.fields}
                    resolver={zodResolver(
                      z.object({
                        team: z.string().nonempty("Required"),
                        members: z.number().min(2, "Min. 2"),
                      }),
                    )}
                    heading="Tell us about your team"
                    content={[
                      {
                        type: "input",
                        name: "team",
                        label: "Team",
                        placeholder: "Your team",
                      },
                      {
                        type: "number",
                        name: "members",
                        label: "Members",
                        placeholder: "Number of members",
                      },
                    ]}
                    buttons={{ back: "Back", next: "Submit" }}
                    back={args.back}
                    next={args.next}
                    pending={args.pending}
                  />
                ),
              },
            },
            {
              submit: (values) => values,
            },
            {
              view: (args) => (
                <Done
                  output={args.values}
                  back={args.back}
                  pending={args.pending}
                />
              ),
            },
          ],
        },
      ],
      default: [
        {
          form: {
            fields: () => ({
              company: ["", []],
              industry: ["", []],
            }),
            render: (args) => (
              <Form
                key="company"
                defaultValues={args.fields}
                resolver={zodResolver(
                  z.object({
                    company: z.string().nonempty("Required"),
                    industry: z.string().nonempty("Required"),
                  }),
                )}
                heading="Tell us about your company"
                content={[
                  {
                    type: "input",
                    name: "company",
                    label: "Company",
                    placeholder: "Your company",
                  },
                  {
                    type: "select",
                    name: "industry",
                    label: "Industry",
                    placeholder: "Select an option",
                    options: [
                      { value: "technology", label: "Technology" },
                      { value: "health", label: "Health" },
                      { value: "education", label: "Education" },
                    ],
                  },
                ]}
                buttons={{ back: "Back", next: "Submit" }}
                back={args.back}
                next={args.next}
                pending={args.pending}
              />
            ),
          },
        },
        {
          submit: (values) => values,
        },
        {
          view: (args) => (
            <Done
              output={args.values}
              back={args.back}
              pending={args.pending}
            />
          ),
        },
      ],
    },
  },
];

export default function Choose() {
  const onSubmit = useCallback<OnSubmit<Schema>>(
    async (output: SubmitOutput<Schema>) => {
      // Show output in the console
      console.log(output);

      // Simulate a network request
      await new Promise((resolve) => setTimeout(resolve, 1000));
    },
    [],
  );

  return <Formity<Schema> flow={flow} onSubmit={onSubmit} />;
}
