<script lang="ts">
  import { navigateTo, getState } from '../../lib/state/game-state.svelte';
  import { vibrateShort, vibrateError } from '../../lib/engine/haptics';
  import { getConversationPreviews } from '../../lib/data/messages';

  const state = getState();

  // The Health app unlocks when the first health-related message arrives (msg-015, ~9h)
  const HEALTH_UNLOCK_MSG = 'msg-015';

  let healthUnlocked = $derived(state.unlockedMessages.includes(HEALTH_UNLOCK_MSG));

  interface AppIcon {
    id: string;
    label: string;
    emoji: string;
    appId: string;
  }

  const apps: AppIcon[] = [
    { id: 'messages', label: 'Meddelanden', emoji: '\ud83d\udcac', appId: 'messages' },
    { id: 'notes', label: 'Anteckningar', emoji: '\ud83d\udcdd', appId: 'notes' },
    { id: 'maps', label: 'Kartor', emoji: '\ud83d\uddfa\ufe0f', appId: 'maps' },
    { id: 'gallery', label: 'Galleri', emoji: '\ud83d\uddbc\ufe0f', appId: 'gallery' },
    { id: 'health', label: 'H\u00e4lsa', emoji: '\u2764\ufe0f', appId: 'health' },
    { id: 'settings', label: 'Inst\u00e4llningar', emoji: '\u2699\ufe0f', appId: 'settings' },
  ];

  function isLocked(appId: string): boolean {
    if (appId === 'health') return !healthUnlocked;
    return false;
  }

  function openApp(appId: string) {
    if (isLocked(appId)) {
      vibrateError();
      return;
    }
    vibrateShort();
    navigateTo(appId as any);
  }
</script>

<div class="home-screen">
  <div class="wallpaper"></div>
  <div class="app-grid">
    {#each apps as app}
      <button class="app-icon" class:locked={isLocked(app.appId)} onclick={() => openApp(app.appId)}>
        <div class="icon-circle">
          <span class="emoji">{app.emoji}</span>
          {#if isLocked(app.appId)}
            <div class="lock-badge">&#128274;</div>
          {/if}
          {#if app.id === 'messages' && state.unlockedMessages.length > state.readMessages.length}
            <div class="badge">{state.unlockedMessages.length - state.readMessages.length}</div>
          {/if}
        </div>
        <span class="label">{app.label}</span>
      </button>
    {/each}
  </div>
</div>

<style>
  .home-screen {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }

  .wallpaper {
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, #0a0a1a 0%, #1a0a2a 50%, #0a1a2a 100%);
  }

  .app-grid {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px 16px;
    padding: 20px;
    width: 100%;
    max-width: 360px;
  }

  .app-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    color: #fff;
    font-family: var(--font-system);
    transition: transform 0.15s;
  }

  .app-icon:active {
    transform: scale(0.9);
  }

  .icon-circle {
    width: 60px;
    height: 60px;
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.12);
    backdrop-filter: blur(10px);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
  }

  .emoji {
    font-size: 28px;
  }

  .app-icon.locked {
    opacity: 0.45;
    cursor: default;
  }

  .app-icon.locked:active {
    transform: none;
    animation: shake 0.3s ease;
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    25% { transform: translateX(-3px); }
    75% { transform: translateX(3px); }
  }

  .lock-badge {
    position: absolute;
    bottom: -2px;
    right: -2px;
    font-size: 12px;
    width: 20px;
    height: 20px;
    background: rgba(0, 0, 0, 0.6);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .badge {
    position: absolute;
    top: -4px;
    right: -4px;
    background: var(--danger);
    color: #fff;
    font-size: 11px;
    font-weight: 700;
    min-width: 18px;
    height: 18px;
    border-radius: 9px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 4px;
  }

  .label {
    font-size: 11px;
    font-weight: 400;
    opacity: 0.9;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.5);
  }
</style>
