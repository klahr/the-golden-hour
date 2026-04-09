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
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="15 18 9 12 15 6"/>
    </svg>
  </button>
  <button class="nav-btn home" onclick={goHome} aria-label="Hem">
    <div class="home-indicator"></div>
  </button>
  <button class="nav-btn" onclick={goBack} aria-label="Senaste">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
      <rect x="3" y="3" width="7" height="7" rx="1.5"/>
      <rect x="14" y="3" width="7" height="7" rx="1.5"/>
      <rect x="3" y="14" width="7" height="7" rx="1.5"/>
      <rect x="14" y="14" width="7" height="7" rx="1.5"/>
    </svg>
  </button>
</div>

<style>
  .nav-bar {
    height: var(--nav-bar-height);
    display: flex;
    align-items: center;
    justify-content: center;
    background: #000;
    flex-shrink: 0;
    padding: 0 40px 4px;
  }

  .nav-btn {
    background: none;
    border: none;
    color: rgba(255, 255, 255, 0.4);
    width: 44px;
    height: 30px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    padding: 0;
    transition: color 0.15s ease;
  }

  .nav-btn:active {
    color: rgba(255, 255, 255, 0.8);
  }

  .nav-btn:disabled {
    opacity: 0;
    pointer-events: none;
  }

  .nav-btn svg {
    width: 20px;
    height: 20px;
  }

  .home {
    flex: 1;
    display: flex;
    justify-content: center;
  }

  .home-indicator {
    width: 134px;
    height: 5px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 100px;
    transition: background 0.15s ease;
  }

  .home:active .home-indicator {
    background: rgba(255, 255, 255, 0.6);
  }
</style>
