import { getState, speedMultiplier } from '../state/game-state.svelte';

const TOTAL_DURATION_MS = 1 * 60 * 60 * 1000; // 1 hour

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
  return Math.max(0, TOTAL_DURATION_MS - getElapsedMs());
}

export function getBatteryPercent(): number {
  const elapsed = getElapsedMs();
  return Math.max(0, Math.round(30 - (elapsed / TOTAL_DURATION_MS) * 30));
}


export function isGameTimeUp(): boolean {
  return getElapsedMs() >= TOTAL_DURATION_MS;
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

export function getMessageTimestamp(offsetMinutes: number): number {
  const state = getState();
  if (!state.startedAt) return Date.now();
  return state.startedAt + offsetMinutes * 60 * 1000;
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

export const TOTAL_DURATION = TOTAL_DURATION_MS;
