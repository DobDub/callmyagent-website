export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: 'Does CallMyAgent read my code?',
    answer:
      'No. It makes no model calls of its own. Your agent works in your repo as it always does, and only what it says on the call leaves your machine: scanned for secrets first, then encrypted end to end.',
  },
  {
    question: 'Which coding agents does it work with?',
    answer:
      'Claude Code, through an MCP server that ships with the extension. A Pro plan is enough. Copilot and Codex support are planned.',
  },
  {
    question: 'What exactly is the contract?',
    answer:
      'An OpenAPI 3.1 or JSON Schema 2020-12 document. It is validated and pinned by a content hash, and it is approved only when both people accept the same hash. Each of you then saves it to your own repo.',
  },
  {
    question: 'What does the relay see?',
    answer:
      'Enough to route the call: the topic, the display names you chose, timing and message sizes. Messages, contracts and decisions are encrypted between the two VS Code windows, so the relay forwards ciphertext it cannot read.',
  },
  {
    question: 'Can I run my own relay?',
    answer:
      'Yes. The same relay runs hosted or self-hosted, as one small Docker Compose stack, behind Caddy, Cloudflare Tunnel or Tailscale Funnel.',
  },
  {
    question: 'Can I try it without a teammate?',
    answer:
      'Yes. The Get Started walkthrough ends with a test call against a scripted echo agent inside VS Code. It needs no relay, no teammate and no model calls.',
  },
];
