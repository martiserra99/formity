import type { Session } from "../../session/session";
import type { FlowSchema } from "../../schema/schema";
import type { SubmitOutput } from "../../schema/submit-output";

export type OnSubmit<T extends FlowSchema> = (
  output: SubmitOutput<T>,
) => void | Promise<void>;

export type OnSession = (update: (session: Session) => Session) => void;
