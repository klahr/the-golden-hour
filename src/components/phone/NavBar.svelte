<script lang="ts">
  import { navigateBack, navigateHome, getState } from '../../lib/state/game-state.svelte';
  import { vibrateShort } from '../../lib/engine/haptics';

  const state = getState();

  function goBack() {
    vibrateShort();
    navigateBack();
  }

  function goHome() {
    vibrateShort();
    navigateHome();
  }
</script>

<div class="nav-bar">
  <button class="nav-btn" onclick={goBack} disabled={state.navStack.length <= 1} aria-label="Tillbaka">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  </button>
  <button class="nav-btn home" onclick={goHome} aria-label="Hem">
    <div class="home-indicator"></div>
  </button>
  <button class="nav-btn" onclick={goBack} aria-label="Senaste">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <rect x="3" y="3" width="7" height="7" rx="1"/>
      <rect x="14" y="3" width="7" height="7" rx="1"/>
      <rect x="3" y="14" width="7" height="7" rx="1"/>
      <rect x="14" y="14" width="7" height="7" rx="1"/>
    </svg>
  </button>
</div>

<style>
  .nav-bar {
    height: var(--nav-bar-height);
    display: flex;
    align-items: center;
    justify-content: space-around;
    background: #000;
    flex-shrink: 0;
    padding: 0 40px;
    border-top: 1px solid rgba(255, 255, 255, 0.05);
  }

  .nav-btn {
    background: none;
    border: none;
    color: #999;
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 10px;
    border-radius: 50%;
    transition: color 0.2s;
  }

  .nav-btn:hover {
    color: #fff;
  }

  .nav-btn:disabled {
    opacity: 0.3;
    cursor: default;
  }

  .nav-btn svg {
    width: 22px;
    height: 22px;
  }

  .home-indicator {
    width: 36px;
    height: 4px;
    background: #666;
    border-radius: 2px;
  }

  .home.nav-btn:hover .home-indicator {
    background: #999;
  }
</style>
