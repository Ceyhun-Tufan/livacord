export interface ScreenShareSession {
  readonly id: string;
  readonly participantId: string;
  /** Epoch milliseconds; the most recently started share wins the spotlight. */
  readonly startedAt: number;
  readonly resolution?: string;
  readonly frameRate?: number;
}
