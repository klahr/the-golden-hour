import { timelineEvents, type TimelineEvent } from '../data/messages';
import { getState, unlockMessage, markConversationUnread, markTimelineComplete, speedMultiplier } from '../state/game-state.svelte';
import { scaledOffsetMs, resolveContent } from './clock.svelte';
import { contacts } from '../data/contacts';
import { vibrateNotification, vibrateCall, vibrateUrgent } from './haptics';

type EventCallback = (event: TimelineEvent) => void;

let timers: ReturnType<typeof setTimeout>[] = [];
let listeners: EventCallback[] = [];

export function onTimelineEvent(callback: EventCallback): () => void {
  listeners.push(callback);
  return () => {
    listeners = listeners.filter(l => l !== callback);
  };
}

function getNotificationTitle(event: TimelineEvent): string {
  if (event.notificationTitle) return event.notificationTitle;
  if (event.type === 'missed-call') return 'Missat samtal';
  const contact = contacts[event.contactId];
  return contact ? contact.name : event.contactId;
}

function getNotificationBody(event: TimelineEvent): string {
  if (event.notificationBody) return resolveContent(event.notificationBody);
  return resolveContent(event.content).slice(0, 120);
}

function fireEvent(event: TimelineEvent): void {
  unlockMessage(event.id);
  markConversationUnread(event.conversationId);

  if (event.type === 'system' && event.id === 'msg-032') {
    markTimelineComplete();
  }

  // Vibrate based on message urgency
  if (event.type === 'missed-call') {
    vibrateCall();
  } else if (event.contactId === 'sjukhuset' || event.content.includes('KRITISKT') || event.content.includes('SVARA')) {
    vibrateUrgent();
  } else {
    vibrateNotification();
  }

  for (const listener of listeners) {
    listener(event);
  }

  // Browser notification for every incoming message (not outgoing/system)
  if (event.type !== 'system' && !event.isOutgoing && 'Notification' in window && Notification.permission === 'granted') {
    const title = getNotificationTitle(event);
    const options: NotificationOptions & { renotify?: boolean } = {
      body: getNotificationBody(event),
      icon: contacts[event.contactId]?.photo ?? '/favicon.svg',
      tag: event.id,
      renotify: true,
    };

    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.ready.then((reg) => {
        reg.showNotification(title, options);
      }).catch(() => {});
    } else {
      try {
        new Notification(title, options);
      } catch {
        // Notification API not available
      }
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
    const eventMs = scaledOffsetMs(event.offsetMinutes);

    if (elapsedMs >= eventMs) {
      // Event should have already fired - unlock it silently
      if (!state.unlockedMessages.includes(event.id)) {
        unlockMessage(event.id);
        markConversationUnread(event.conversationId);
        if (event.type === 'system' && event.id === 'msg-032') {
          markTimelineComplete();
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
