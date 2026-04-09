import { getState, speedMultiplier, getGameDurationMs } from '../state/game-state.svelte';

export function getElapsedMs(): number {
  const state = getState();
  if (!state.startedAt) return 0;
  return (Date.now() - state.startedAt) * speedMultiplier;
}

export function getElapsedMinutes(): number {
  return getElapsedMs() / (60 * 1000);
}

export function getElapsedHours(): number {
  return getElapsedMs() / (60 * 60 * 1000);
}

export function getRemainingMs(): number {
  return Math.max(0, getGameDurationMs() - getElapsedMs());
}

export function getBatteryPercent(): number {
  const elapsed = getElapsedMs();
  const duration = getGameDurationMs();
  return Math.max(0, Math.round(30 - (elapsed / duration) * 30));
}


export function isGameTimeUp(): boolean {
  return getElapsedMs() >= getGameDurationMs();
}

// Returns the simulated phone time, respecting speed multiplier
export function getGameTime(): Date {
  const state = getState();
  if (!state.startedAt) return new Date();
  const elapsed = getElapsedMs();
  return new Date(state.startedAt + elapsed);
}

export function formatTime(): string {
  return getGameTime().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
}

export function formatDate(): string {
  return getGameTime().toLocaleDateString('sv-SE', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  });
}

/** Convert an offsetMinutes (authored for a 60-min span) to real ms offset */
export function scaledOffsetMs(offsetMinutes: number): number {
  if (offsetMinutes < 0) return offsetMinutes * 60 * 1000; // history: unchanged
  const duration = getGameDurationMs();
  return (offsetMinutes / 60) * duration;
}

export function getMessageTimestamp(offsetMinutes: number): number {
  const state = getState();
  if (!state.startedAt) return Date.now();
  return state.startedAt + scaledOffsetMs(offsetMinutes);
}

export function formatMessageTimestamp(offsetMinutes: number): string {
  const ts = getMessageTimestamp(offsetMinutes);
  return new Date(ts).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
}

export function formatMessageDate(offsetMinutes: number): string {
  const ts = getMessageTimestamp(offsetMinutes);
  const date = new Date(ts);
  const gameNow = getGameTime();

  if (date.toDateString() === gameNow.toDateString()) return 'Idag';

  const yesterday = new Date(gameNow);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return 'Igår';

  return date.toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'long' });
}

export function formatListTimestamp(offsetMinutes: number): string {
  const ts = getMessageTimestamp(offsetMinutes);
  const date = new Date(ts);
  const gameNow = getGameTime();

  if (date.toDateString() === gameNow.toDateString()) {
    return date.toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
  }

  const yesterday = new Date(gameNow);
  yesterday.setDate(yesterday.getDate() - 1);
  if (date.toDateString() === yesterday.toDateString()) return 'Igår';

  return date.toLocaleDateString('sv-SE', { day: 'numeric', month: 'short' });
}

const textSmileys: [RegExp, string][] = [
  [/;D/g, '😜'],
  [/:D/g, '😄'],
  [/:\)/g, '🙂'],
  [/;\)/g, '😉'],
  [/:P/g, '😛'],
  [/:\(/g, '😞'],
  [/<3/g, '❤️'],
];

export function resolveContent(text: string): string {
  let result = text
    .replace(/\{surgeryTime\}/g, getSurgeryTimeFormatted())
    .replace(/\{arrivalTime\}/g, getArrivalTimeFormatted());
  for (const [pattern, emoji] of textSmileys) {
    result = result.replace(pattern, emoji);
  }
  return result;
}

export function getArrivalTimeFormatted(): string {
  const state = getState();
  if (!state.surgeryTime) return '??:??';
  return new Date(state.surgeryTime - 45 * 60 * 1000).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
}

export function getSurgeryTimeFormatted(): string {
  const state = getState();
  if (!state.surgeryTime) return '??:??';
  return new Date(state.surgeryTime).toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' });
}
