<script lang="ts">
  import { getState, navigateTo, startPowerOff, initBrowserHistory } from '../../lib/state/game-state.svelte';
  import { reconcileAndSchedule, onTimelineEvent, requestNotificationPermission, stopScheduler } from '../../lib/engine/scheduler';
  import type { TimelineEvent } from '../../lib/data/messages';

  import StatusBar from './StatusBar.svelte';
  import NavBar from './NavBar.svelte';
  import HomeScreen from './HomeScreen.svelte';
  import CrackedScreen from '../overlays/CrackedScreen.svelte';
  import IncomingCall from '../overlays/IncomingCall.svelte';
  import NotificationBanner from '../overlays/NotificationBanner.svelte';

  import MessagesList from '../apps/messages/MessagesList.svelte';
  import Conversation from '../apps/messages/Conversation.svelte';
  import GalleryGrid from '../apps/gallery/GalleryGrid.svelte';
  import HealthApp from '../apps/health/HealthApp.svelte';
  import NotesApp from '../apps/notes/NotesApp.svelte';
  import MapsApp from '../apps/maps/MapsApp.svelte';
  import SettingsApp from '../apps/settings/SettingsApp.svelte';

  const gameState = getState();

  let currentNotification: TimelineEvent | null = $state(null);
  let incomingCall: TimelineEvent | null = $state(null);

  let shutdownTimer: ReturnType<typeof setTimeout> | null = null;

  $effect(() => {
    const cleanupHistory = initBrowserHistory();

    // Request notification permission
    requestNotificationPermission();

    // Start the timeline scheduler
    reconcileAndSchedule();

    // Listen for new events
    const unsubscribe = onTimelineEvent((event) => {
      if (event.type === 'missed-call') {
        // Show ringing screen first, then it becomes a missed call
        incomingCall = event;
      } else if (event.isNotification) {
        currentNotification = event;
      }
    });

    // Re-reconcile on page focus (in case we were backgrounded)
    const handleFocus = () => reconcileAndSchedule();
    window.addEventListener('focus', handleFocus);

    return () => {
      cleanupHistory();
      unsubscribe();
      window.removeEventListener('focus', handleFocus);
      stopScheduler();
    };
  });

  // Monitor for shutdown: all messages read + 5 second delay
  $effect(() => {
    if (!gameState.timelineComplete) return;

    // Check all real-time messages (msg-*) except the system message
    const readableIds = gameState.unlockedMessages.filter(
      id => id.startsWith('msg-') && id !== 'msg-032'
    );
    const allRead = readableIds.length > 0 &&
      readableIds.every(id => gameState.readMessages.includes(id));

    if (allRead) {
      if (!shutdownTimer) {
        shutdownTimer = setTimeout(() => startPowerOff(), 15000);
      }
    } else {
      if (shutdownTimer) {
        clearTimeout(shutdownTimer);
        shutdownTimer = null;
      }
    }

    return () => {
      if (shutdownTimer) {
        clearTimeout(shutdownTimer);
        shutdownTimer = null;
      }
    };
  });

  function dismissCall() {
    incomingCall = null;
  }

  function dismissNotification() {
    currentNotification = null;
  }

  function tapNotification(event: TimelineEvent) {
    currentNotification = null;
    if (event.conversationId && event.conversationId !== 'system') {
      navigateTo('conversation', event.conversationId);
    }
  }
</script>

<div class="phone-shell">
  <StatusBar />

  <div class="content-area">
    {#if gameState.currentApp === 'home'}
      <HomeScreen />
    {:else if gameState.currentApp === 'messages'}
      <MessagesList />
    {:else if gameState.currentApp === 'conversation' && gameState.currentConversation}
      {#key gameState.currentConversation}
        <Conversation />
      {/key}
    {:else if gameState.currentApp === 'gallery'}
      <GalleryGrid />
    {:else if gameState.currentApp === 'health'}
      <HealthApp />
    {:else if gameState.currentApp === 'notes'}
      <NotesApp />
    {:else if gameState.currentApp === 'maps'}
      <MapsApp />
    {:else if gameState.currentApp === 'settings'}
      <SettingsApp />
    {:else}
      <HomeScreen />
    {/if}
  </div>

  <NavBar />

  <!-- Overlays -->
  {#if incomingCall}
    <IncomingCall event={incomingCall} ondismiss={dismissCall} />
  {/if}
  <CrackedScreen />
  <NotificationBanner
    event={currentNotification}
    ondismiss={dismissNotification}
    ontap={tapNotification}
  />
</div>

<style>
  .phone-shell {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #000;
    position: relative;
    overflow: hidden;
  }

  .content-area {
    flex: 1;
    overflow: hidden;
    position: relative;
    animation: appFadeIn 0.15s ease;
  }

  @keyframes appFadeIn {
    from { opacity: 0.6; }
    to { opacity: 1; }
  }
</style>
