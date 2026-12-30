import type { Session } from "../../session";

export type OnSession = (update: (session: Session) => Session) => void;
