<script lang="ts">
  import { navigateTo, getState } from '../../lib/state/game-state.svelte';
  import { vibrateShort, vibrateError } from '../../lib/engine/haptics';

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
    color: string;
  }

  const apps: AppIcon[] = [
    { id: 'messages', label: 'Meddelanden', emoji: '\ud83d\udcac', appId: 'messages', color: 'linear-gradient(135deg, #5dce55 0%, #34b829 100%)' },
    { id: 'notes', label: 'Anteckningar', emoji: '\ud83d\udcdd', appId: 'notes', color: 'linear-gradient(135deg, #ffd60a 0%, #f5c800 100%)' },
    { id: 'maps', label: 'Kartor', emoji: '\ud83d\uddfa\ufe0f', appId: 'maps', color: 'linear-gradient(135deg, #4cd964 0%, #30b850 50%, #28a745 100%)' },
    { id: 'gallery', label: 'Galleri', emoji: '\ud83d\uddbc\ufe0f', appId: 'gallery', color: 'linear-gradient(135deg, #ff6b6b 0%, #ee5a24 50%, #f39c12 100%)' },
    { id: 'health', label: 'H\u00e4lsa', emoji: '\u2764\ufe0f', appId: 'health', color: 'linear-gradient(135deg, #ff2d55 0%, #e91e63 100%)' },
    { id: 'settings', label: 'Inst\u00e4llningar', emoji: '\u2699\ufe0f', appId: 'settings', color: 'linear-gradient(135deg, #8e8e93 0%, #636366 100%)' },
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
        <div class="icon-square" style:background={app.color}>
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
    gap: 24px 0;
    padding: 16px 24px 32px;
    width: 100%;
    max-width: 380px;
  }

  .app-icon {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 6px;
    background: none;
    border: none;
    cursor: pointer;
    padding: 0;
    color: #fff;
    font-family: var(--font-system);
    transition: transform 0.1s ease;
  }

  .app-icon:active {
    transform: scale(0.85);
  }

  .icon-square {
    width: 60px;
    height: 60px;
    border-radius: 14px;
    display: flex;
    align-items: center;
    justify-content: center;
    position: relative;
    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
  }

  .emoji {
    font-size: 30px;
    line-height: 1;
    filter: saturate(0) brightness(10);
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
    border: 1px solid rgba(255, 255, 255, 0.15);
  }

  .badge {
    position: absolute;
    top: -5px;
    right: -5px;
    background: #ff3b30;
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
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
  }

  .label {
    font-size: 11px;
    font-weight: 500;
    opacity: 0.95;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.7);
    letter-spacing: -0.1px;
  }
</style>
