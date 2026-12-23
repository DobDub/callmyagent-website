import { useEffect, useReducer, useRef } from 'react';
import { delayBefore, initialPlayback, isFinished, playbackReducer } from './playback';
import type { DemoCall, DemoEntry, Side, Speaker } from './types';
import styles from './CallDemo.module.css';

interface Props {
  call: DemoCall;
}

const sideOf = (speaker: Speaker): Side => (speaker.endsWith('-a') ? 'a' : 'b');

function speakerName(call: DemoCall, speaker: Speaker): string {
  const person = call.sides[sideOf(speaker)].person;
  return speaker.startsWith('agent') ? `${person}’s agent` : person;
}

function Check() {
  return (
    <svg className={styles.check} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function Entry({ call, entry }: { call: DemoCall; entry: DemoEntry }) {
  switch (entry.kind) {
    case 'event':
      return <li className={styles.event}>{entry.text}</li>;
    case 'message': {
      const isAgent = entry.from.startsWith('agent');
      return (
        <li
          className={styles.message}
          data-side={sideOf(entry.from)}
          data-author={isAgent ? 'agent' : 'person'}
        >
          <span className={styles.who}>
            {speakerName(call, entry.from)}
            {!isAgent && <span className={styles.tag}>typed this</span>}
          </span>
          <p>{entry.text}</p>
        </li>
      );
    }
    case 'contract':
      return (
        <li className={styles.contract} data-side={sideOf(entry.from)}>
          <span className={styles.who}>
            Contract v{entry.version}
            <span className={styles.tag}>proposed by {speakerName(call, entry.from)}</span>
          </span>
          <p>{entry.summary}</p>
          <code>sha256:{entry.hash}…</code>
        </li>
      );
    case 'approval':
      return (
        <li className={styles.approval}>
          <Check />
          {call.sides[entry.person].person} approved v{entry.version}
          <code>sha256:{entry.hash}…</code>
        </li>
      );
  }
}

/**
 * A scripted call that plays itself once it scrolls into view.
 *
 * The server renders the whole transcript. In the browser it collapses to the first entry
 * and plays, unless the visitor prefers reduced motion. CSS hides the rest before hydration,
 * so the full transcript never flashes.
 */
export default function CallDemo({ call }: Props) {
  const total = call.entries.length;
  const [state, dispatch] = useReducer(playbackReducer, total, initialPlayback);
  const panelRef = useRef<HTMLElement>(null);
  const listRef = useRef<HTMLOListElement>(null);
  const previouslyShown = useRef(state.shown);

  // Take over from the server-rendered transcript, then start once visible.
  useEffect(() => {
    listRef.current?.removeAttribute('data-ssr');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    dispatch({ type: 'replay' });
    dispatch({ type: 'pause' });
    const panel = panelRef.current;
    if (!panel || !('IntersectionObserver' in window)) {
      dispatch({ type: 'play' });
      return;
    }
    const observer = new IntersectionObserver(
      ([first]) => {
        if (first?.isIntersecting) {
          dispatch({ type: 'play' });
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );
    observer.observe(panel);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!state.playing) return;
    const timer = window.setTimeout(
      () => dispatch({ type: 'tick' }),
      delayBefore(call.entries[state.shown - 1]),
    );
    return () => window.clearTimeout(timer);
  }, [state.playing, state.shown, call.entries]);

  // Keep the newest entry in view, inside the panel only (never scroll the page).
  useEffect(() => {
    const list = listRef.current;
    // Unchanged on first render: someone who gets the whole call at once starts at the top.
    if (!list || previouslyShown.current === state.shown) return;
    previouslyShown.current = state.shown;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    list.scrollTo({ top: list.scrollHeight, behavior: reduce ? 'auto' : 'smooth' });
  }, [state.shown]);

  const finished = isFinished(state);
  const { a, b } = call.sides;

  return (
    <figure className={styles.panel} ref={panelRef}>
      <figcaption className={styles.bar}>
        <span className={styles.status} data-live={!finished || undefined}>
          {finished ? 'Call ended' : 'On call'}
        </span>
        <span className={styles.topic}>{call.topic}</span>
        <span className={styles.parties}>
          {a.person} <span className={styles.muted}>({a.role})</span> and {b.person}{' '}
          <span className={styles.muted}>({b.role})</span>
        </span>
      </figcaption>

      <ol
        className={styles.transcript}
        ref={listRef}
        data-ssr=""
        aria-label="Call transcript"
        tabIndex={0}
      >
        {call.entries.slice(0, state.shown).map((entry, i) => (
          <Entry key={i} call={call} entry={entry} />
        ))}
      </ol>

      <div className={styles.controls}>
        <button type="button" onClick={() => dispatch({ type: state.playing ? 'pause' : 'play' })}>
          {state.playing ? 'Pause' : finished ? 'Replay' : 'Play'}
        </button>
        <button type="button" onClick={() => dispatch({ type: 'show-all' })} disabled={finished}>
          Show all
        </button>
      </div>
    </figure>
  );
}
