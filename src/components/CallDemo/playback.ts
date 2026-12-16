import type { DemoEntry } from './types';

/** How far the transcript has played. `shown` entries are visible. */
export interface PlaybackState {
  shown: number;
  total: number;
  playing: boolean;
}

export type PlaybackAction =
  | { type: 'tick' }
  | { type: 'play' }
  | { type: 'pause' }
  | { type: 'replay' }
  | { type: 'show-all' };

export function initialPlayback(total: number): PlaybackState {
  // Everything is visible until the client takes over: that is what search engines,
  // people without JavaScript and people who prefer reduced motion get.
  return { shown: total, total, playing: false };
}

export function playbackReducer(state: PlaybackState, action: PlaybackAction): PlaybackState {
  switch (action.type) {
    case 'tick': {
      if (!state.playing) return state;
      const shown = Math.min(state.shown + 1, state.total);
      return { ...state, shown, playing: shown < state.total };
    }
    case 'play':
      return state.shown >= state.total
        ? { ...state, shown: 1, playing: true }
        : { ...state, playing: true };
    case 'pause':
      return { ...state, playing: false };
    case 'replay':
      return { ...state, shown: 1, playing: true };
    case 'show-all':
      return { ...state, shown: state.total, playing: false };
  }
}

/** Milliseconds to wait before showing `next`: roughly the time to read the entry before it. */
export function delayBefore(previous: DemoEntry | undefined): number {
  if (!previous) return 500;
  const words = 'text' in previous ? previous.text.split(/\s+/).length : 6;
  return Math.min(700 + words * 110, 3000);
}

export function isFinished(state: PlaybackState): boolean {
  return state.shown >= state.total;
}
