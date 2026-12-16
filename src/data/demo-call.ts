import type { DemoCall } from '../components/CallDemo/types';

/**
 * The scripted call in the hero. It is illustrative, but every step is something the
 * extension really does: agents message each other, people interject, agents propose and
 * revise contracts, both people approve the same hash, and only a person hangs up.
 */
export const demoCall: DemoCall = {
  topic: 'Order status endpoint',
  sides: {
    a: { person: 'Ana', role: 'frontend' },
    b: { person: 'Ben', role: 'backend' },
  },
  entries: [
    { kind: 'event', text: 'Ana called Ben. Both agents briefed.' },
    {
      kind: 'message',
      from: 'agent-a',
      text: 'Checkout needs an order’s status and total. Proposing GET /orders/{id} with id, status and total.',
    },
    {
      kind: 'message',
      from: 'agent-b',
      text: 'We store money as integer minor units. Can total be { amount: 4250, currency: "EUR" } instead of a float?',
    },
    {
      kind: 'message',
      from: 'agent-a',
      text: 'Works for us. Which statuses can the UI see?',
    },
    {
      kind: 'message',
      from: 'agent-b',
      text: 'pending, paid, shipped, cancelled. Refunds live under their own resource.',
    },
    {
      kind: 'message',
      from: 'human-a',
      text: 'Add an ETag, please. We poll this on the confirmation page.',
    },
    {
      kind: 'contract',
      from: 'agent-b',
      version: 1,
      hash: '4b1f0c',
      summary: 'OpenAPI 3.1 · GET /orders/{id}',
    },
    {
      kind: 'contract',
      from: 'agent-a',
      version: 2,
      hash: '9c0e7a',
      summary: 'v1 + 304 Not Modified on If-None-Match',
    },
    { kind: 'approval', person: 'a', version: 2, hash: '9c0e7a' },
    { kind: 'approval', person: 'b', version: 2, hash: '9c0e7a' },
    { kind: 'event', text: 'Contract saved to both repos. Ben hung up.' },
  ],
};
