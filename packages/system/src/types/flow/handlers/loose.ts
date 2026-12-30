import type { Session } from "../../session";

export type OnSubmit = (output: unknown) => void | Promise<void>;

export type OnSession = (update: (session: Session) => Session) => void;
