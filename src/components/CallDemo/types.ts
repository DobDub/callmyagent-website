export type Side = 'a' | 'b';
export type Speaker = 'agent-a' | 'agent-b' | 'human-a' | 'human-b';

export type DemoEntry =
  | { kind: 'event'; text: string }
  | { kind: 'message'; from: Speaker; text: string }
  | { kind: 'contract'; from: Speaker; version: number; hash: string; summary: string }
  | { kind: 'approval'; person: Side; version: number; hash: string };

export interface DemoCall {
  topic: string;
  sides: Record<Side, { person: string; role: string }>;
  entries: DemoEntry[];
}
