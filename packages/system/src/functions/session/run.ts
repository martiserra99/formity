import type { ActionOutput } from "../../types/flow/action-output";
import type { OnSession } from "../../types/flow/handlers/loose";

type Args = {
  action: () => ActionOutput | Promise<ActionOutput>;
  onSession: OnSession;
};

/**
 * Awaits an action, which counts as pending in the session until it finishes or
 * fails. Actions can overlap, so the count is always changed from the current one.
 */
export async function run(args: Args): Promise<ActionOutput> {
  args.onSession((session) => ({ ...session, pending: session.pending + 1 }));
  try {
    return await args.action();
  } finally {
    args.onSession((session) => ({ ...session, pending: session.pending - 1 }));
  }
}
