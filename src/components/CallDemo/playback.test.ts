import { delayBefore, initialPlayback, isFinished, playbackReducer } from './playback';

describe('playbackReducer', () => {
  it('starts with everything visible and not playing', () => {
    expect(initialPlayback(5)).toEqual({ shown: 5, total: 5, playing: false });
  });

  it('replays from the first entry', () => {
    expect(playbackReducer(initialPlayback(5), { type: 'replay' })).toEqual({
      shown: 1,
      total: 5,
      playing: true,
    });
  });

  it('advances one entry per tick and stops at the end', () => {
    let state = playbackReducer(initialPlayback(3), { type: 'replay' });
    state = playbackReducer(state, { type: 'tick' });
    expect(state).toMatchObject({ shown: 2, playing: true });
    state = playbackReducer(state, { type: 'tick' });
    expect(state).toMatchObject({ shown: 3, playing: false });
    expect(isFinished(state)).toBe(true);
    expect(playbackReducer(state, { type: 'tick' })).toBe(state);
  });

  it('ignores ticks while paused', () => {
    const paused = playbackReducer(playbackReducer(initialPlayback(3), { type: 'replay' }), {
      type: 'pause',
    });
    expect(playbackReducer(paused, { type: 'tick' })).toBe(paused);
  });

  it('restarts when play is pressed at the end', () => {
    expect(playbackReducer(initialPlayback(4), { type: 'play' })).toMatchObject({
      shown: 1,
      playing: true,
    });
  });

  it('resumes where it paused', () => {
    const state = { shown: 2, total: 4, playing: false };
    expect(playbackReducer(state, { type: 'play' })).toEqual({ ...state, playing: true });
  });

  it('can skip to the end', () => {
    const state = { shown: 2, total: 4, playing: true };
    expect(playbackReducer(state, { type: 'show-all' })).toEqual({
      shown: 4,
      total: 4,
      playing: false,
    });
  });
});

describe('delayBefore', () => {
  it('gives longer messages more reading time, within bounds', () => {
    const short = delayBefore({ kind: 'event', text: 'Hi.' });
    const long = delayBefore({ kind: 'event', text: 'word '.repeat(40) });
    expect(short).toBeLessThan(long);
    expect(long).toBeLessThanOrEqual(3000);
  });
});
