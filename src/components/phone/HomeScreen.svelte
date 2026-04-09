<script lang="ts">
  import { navigateTo, getState } from '../../lib/state/game-state.svelte';
  import { vibrateShort, vibrateError } from '../../lib/engine/haptics';
  import { getConversationPreviews } from '../../lib/data/messages';

  const state = getState();

  const HEALTH_UNLOCK_MSG = 'msg-008';

  let healthUnlocked = $derived(state.unlockedMessages.includes(HEALTH_UNLOCK_MSG));

  let unreadCount = $derived(
    state.unlockedMessages.filter(id => id.startsWith('msg-') && !state.readMessages.includes(id)).length
  );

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
          {#if app.id === 'messages' && unreadCount > 0}
            <div class="badge">{unreadCount}</div>
          {/if}
        </div>
        <span class="label">{app.label}</span>
      </button>
    {/each}
  </div>
</div>

<style>
  .home-screen {
    width: 100%;
    height: 100%;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    position: relative;
    overflow: hidden;
  }

  .wallpaper {
    position: absolute;
    inset: 0;
    background: url('/photos/wallpaper.jpg') center bottom / cover no-repeat;
  }

  .app-grid {
    position: relative;
    z-index: 1;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 28px 20px;
    padding: 20px 28px 32px;
    width: 100%;
    max-width: 360px;
  }

  .app-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 4px;
    color: #fff;
    font-family: var(--font-system);
    transition: transform 0.12s ease;
  }

  .app-icon:active {
    transform: scale(0.88);
  }

  .icon-circle {
    width: 62px;
    height: 62px;
    border-radius: 15px;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.06);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.06);
  }

  .emoji {
    font-size: 28px;
    line-height: 1;
  }

  .app-icon.locked {
    opacity: 0.35;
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
    bottom: -3px;
    right: -3px;
    font-size: 11px;
    width: 20px;
    height: 20px;
    background: rgba(0, 0, 0, 0.7);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 1px solid rgba(255, 255, 255, 0.1);
  }

  .badge {
    position: absolute;
    top: -5px;
    right: -5px;
    background: var(--danger);
    color: #fff;
    font-size: 12px;
    font-weight: 700;
    min-width: 20px;
    height: 20px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0 5px;
    box-shadow: 0 1px 4px rgba(255, 59, 48, 0.4);
  }

  .label {
    font-size: 11px;
    font-weight: 500;
    opacity: 0.9;
    text-shadow: 0 1px 4px rgba(0, 0, 0, 0.6);
    letter-spacing: -0.1px;
  }
</style>
