import type { Back, Next } from "@formity/react";
import type { DefaultValues, Resolver } from "react-hook-form";

import { useEffect, useEffectEvent } from "react";
import { useForm, FormProvider } from "react-hook-form";

import { ItemView, type Item } from "./item";
import { StepHeading } from "../step-heading";
import { Button } from "../button";
import { ArrowLeft, ArrowRight } from "../icons";

export interface StepProps<T extends Record<string, unknown>> {
  fields: T;
  back: Back<T>;
  next: Next<T>;
  pending: boolean;
}

export interface ExtraButton<T extends Record<string, unknown>> {
  label: string;
  disabled: boolean;
  onClick: (fields: T) => void;
}

interface FormProps<T extends Record<string, unknown>> {
  defaultValues: DefaultValues<T>;
  resolver: Resolver<T>;
  heading: string;
  content: Item[];
  buttons: {
    back: string | null;
    next: string;
  };
  back: (fields: T) => void;
  next: (fields: T) => Promise<void>;
  pending: boolean;
  /** Called with the current fields each time that one changes. */
  onChange?: (fields: T) => void;
  extraButtons?: ExtraButton<T>[];
}

export function Form<T extends Record<string, unknown>>({
  defaultValues,
  resolver,
  heading,
  content,
  buttons,
  back,
  next,
  pending,
  onChange = () => {},
  extraButtons = [],
}: FormProps<T>) {
  const form = useForm({ defaultValues, resolver });
  const error = form.formState.errors.root;

  const onFieldsChange = useEffectEvent(onChange);

  useEffect(() => {
    return form.subscribe({
      formState: { values: true },
      callback: (state) => onFieldsChange(state.values),
    });
  }, [form]);

  /** Goes forward, showing the error of a submit that fails. The flow stays at this step. */
  async function submit(fields: T) {
    form.clearErrors("root");
    try {
      await next(fields);
    } catch (error) {
      let message = "Something went wrong";
      if (error instanceof Error) {
        message = error.message;
      }
      form.setError("root", { message });
    }
  }

  return (
    <form
      onSubmit={form.handleSubmit(submit)}
      className="mx-auto w-full max-w-118"
      autoComplete="off"
    >
      <FormProvider {...form}>
        <div>
          <StepHeading>{heading}</StepHeading>
          <div className="my-5 flex flex-col gap-4">
            {content.map((field, index) => (
              <ItemView key={index} {...field} />
            ))}
          </div>
          {error && (
            <p
              role="alert"
              className="mb-5 rounded-[10px] border-2 border-danger px-3.5 py-2 text-[17px] font-medium text-danger"
            >
              {error.message}
            </p>
          )}
          <div className="flex flex-wrap justify-between gap-3">
            {buttons.back && (
              <Button
                type="button"
                variant="secondary"
                disabled={pending}
                onClick={() => back(form.getValues())}
              >
                <ArrowLeft />
                {buttons.back}
              </Button>
            )}
            <Button
              type="submit"
              variant="primary"
              className="ml-auto"
              disabled={pending}
            >
              {pending ? "Submitting..." : buttons.next}
              {!pending && <ArrowRight />}
            </Button>
          </div>
          {extraButtons.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2.5 border-t border-line pt-6">
              {extraButtons.map((button) => (
                <Button
                  key={button.label}
                  type="button"
                  variant="tint"
                  className="flex-1"
                  disabled={pending || button.disabled}
                  onClick={() => button.onClick(form.getValues())}
                >
                  {button.label}
                </Button>
              ))}
            </div>
          )}
        </div>
      </FormProvider>
    </form>
  );
}
