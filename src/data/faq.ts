export interface FaqItem {
  question: string;
  answer: string;
}

export const faq: FaqItem[] = [
  {
    question: 'Does my code leave my machine?',
    answer:
      'Only what you and your agent say on the call, and the contracts you agree on. If your agent quotes some code in a message, your teammate and their agent will see it, and it becomes part of their Claude session.',
  },
  {
    question: 'Which coding agents does it work with?',
    answer: 'Claude Code for now, and a Pro plan is enough. Copilot and Codex are planned.',
  },
  {
    question: 'What does the relay see?',
    answer:
      'The call topic, the display names you chose, who sent a message and when, and how big it was. If you sign in with GitHub, it also sees your username. It can’t read the messages or the contracts.',
  },
  {
    question: 'Can I run my own relay?',
    answer:
      'Yes. It’s the same relay we host, it runs with Docker Compose, and it idles at about 70 MB of memory.',
  },
  {
    question: 'Can I try it without a teammate?',
    answer:
      'Yes. There’s a test call where the other side is a small script that echoes your agent and approves what it proposes. It all runs inside VS Code. Your own agent’s turns count against your Claude plan as usual.',
  },
];
