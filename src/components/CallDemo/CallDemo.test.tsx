import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import CallDemo from './CallDemo';
import type { DemoCall } from './types';

const call: DemoCall = {
  topic: 'Test topic',
  sides: { a: { person: 'Ana', role: 'frontend' }, b: { person: 'Ben', role: 'backend' } },
  entries: [
    { kind: 'event', text: 'Ana called Ben.' },
    { kind: 'message', from: 'agent-a', text: 'Hello from the frontend.' },
    { kind: 'message', from: 'human-b', text: 'Ben steps in.' },
    { kind: 'contract', from: 'agent-b', version: 1, hash: 'abc123', summary: 'OpenAPI 3.1' },
    { kind: 'approval', person: 'a', version: 1, hash: 'abc123' },
  ],
};

function mockReducedMotion(reduce: boolean) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: reduce && query.includes('reduce'),
    media: query,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }));
}

const items = () => screen.getByRole('list', { name: 'Call transcript' }).querySelectorAll('li');

beforeEach(() => {
  Element.prototype.scrollTo = vi.fn();
});

afterEach(() => {
  vi.useRealTimers();
});

describe('CallDemo', () => {
  it('shows the whole call at once for people who prefer reduced motion', () => {
    mockReducedMotion(true);
    render(<CallDemo call={call} />);
    expect(items()).toHaveLength(5);
    expect(screen.getByText('Call ended')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Replay' })).toBeInTheDocument();
  });

  it('plays the call one entry at a time', () => {
    vi.useFakeTimers();
    mockReducedMotion(false);
    render(<CallDemo call={call} />);
    expect(items()).toHaveLength(1);
    expect(screen.getByText('On call')).toBeInTheDocument();

    act(() => vi.advanceTimersByTime(5000));
    expect(items().length).toBeGreaterThan(1);

    for (let i = 0; i < call.entries.length; i++) act(() => vi.runOnlyPendingTimers());
    expect(items()).toHaveLength(5);
    expect(screen.getByText('Call ended')).toBeInTheDocument();
  });

  it('labels who said what', () => {
    mockReducedMotion(true);
    render(<CallDemo call={call} />);
    expect(screen.getByText('Ana’s agent')).toBeInTheDocument();
    expect(screen.getByText('Contract v1')).toBeInTheDocument();
    expect(screen.getByText(/Ana approved v1/)).toBeInTheDocument();
  });

  it('can pause and skip to the end', async () => {
    mockReducedMotion(false);
    const user = userEvent.setup();
    render(<CallDemo call={call} />);

    await user.click(screen.getByRole('button', { name: 'Pause' }));
    expect(screen.getByRole('button', { name: 'Play' })).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Show all' }));
    expect(items()).toHaveLength(5);
    expect(screen.getByRole('button', { name: 'Show all' })).toBeDisabled();
  });
});
