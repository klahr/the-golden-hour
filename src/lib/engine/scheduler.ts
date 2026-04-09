import { timelineEvents, type TimelineEvent } from '../data/messages';
import { getState, unlockMessage, triggerGameOver, speedMultiplier } from '../state/game-state.svelte';
import { vibrate } from './haptics';

type EventCallback = (event: TimelineEvent) => void;

let timers: ReturnType<typeof setTimeout>[] = [];
let listeners: EventCallback[] = [];

export function onTimelineEvent(callback: EventCallback): () => void {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter(l => l !== callback);
  };
}

function fireEvent(event: TimelineEvent): void {
  unlockMessage(event.id);

  if (event.type === 'system' && event.id === 'msg-043') {
    triggerGameOver();
  }

  vibrate([50, 30, 50]);

  for (const listener of listeners) {
    listener(event);
  }

  // Web Notification
  if (event.isNotification && Notification.permission === 'granted') {
    try {
      new Notification(event.notificationTitle || 'Sista Svaret', {
        body: event.notificationBody || event.content.slice(0, 100),
        icon: '/icons/icon-192.png',
        tag: event.id,
      });
    } catch {
      // Notification API not available
    }
  }
}

export function reconcileAndSchedule(): void {
  // Clear existing timers
  for (const timer of timers) clearTimeout(timer);
  timers = [];

  const state = getState();
  if (!state.startedAt || state.permanentlyLocked) return;

  const now = Date.now();
  const elapsedMs = (now - state.startedAt) * speedMultiplier;

  for (const event of timelineEvents) {
    const eventMs = event.offsetMinutes * 60 * 1000;

    if (elapsedMs >= eventMs) {
      // Event should have already fired - unlock it silently
      if (!state.unlockedMessages.includes(event.id)) {
        unlockMessage(event.id);
        if (event.type === 'system' && event.id === 'msg-043') {
          triggerGameOver();
          return;
        }
      }
    } else {
      // Schedule for the future
      const delayMs = (eventMs - elapsedMs) / speedMultiplier;
      const timer = setTimeout(() => fireEvent(event), delayMs);
      timers.push(timer);
    }
  }
}

export function stopScheduler(): void {
  for (const timer of timers) clearTimeout(timer);
  timers = [];
  listeners = [];
}

export function requestNotificationPermission(): void {
  if ('Notification' in window && Notification.permission === 'default') {
    Notification.requestPermission();
  }
}
