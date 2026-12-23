import type { OnSubmit, OnSession } from "../../types/flow/handlers/loose";

type Args = {
  output: unknown;
  onSubmit: OnSubmit;
  onSession: OnSession;
};

/**
 * Awaits a submit, which counts as pending in the session until it finishes or
 * fails. Submits can overlap, so the count is always changed from the current one.
 */
export async function run(args: Args): Promise<void> {
  args.onSession((session) => ({ ...session, pending: session.pending + 1 }));
  try {
    await args.onSubmit(args.output);
  } finally {
    args.onSession((session) => ({ ...session, pending: session.pending - 1 }));
  }
}
