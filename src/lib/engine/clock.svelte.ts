import { getState, speedMultiplier } from '../state/game-state.svelte';

const TOTAL_DURATION_MS = 24 * 60 * 60 * 1000; // 24 hours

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
  return Math.max(0, Math.round(100 - (elapsed / TOTAL_DURATION_MS) * 100));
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

export const TOTAL_DURATION = TOTAL_DURATION_MS;
