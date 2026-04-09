<script lang="ts">
  import { getState, updateState, unlockMessage, markMessageRead, markConversationRead, triggerGameOver, computeSurgeryTime } from './lib/state/game-state.svelte';
  import { getHistoryMessageIds, getConversationIds } from './lib/data/messages';
  import BootSequence from './components/boot/BootSequence.svelte';
  import PowerOffSequence from './components/boot/PowerOffSequence.svelte';
  import PatternLock from './components/boot/PatternLock.svelte';
  import PhoneShell from './components/phone/PhoneShell.svelte';
  import GameOver from './components/gameover/GameOver.svelte';
  import IntroScreen from './components/boot/IntroScreen.svelte';

  const state = getState();

  function startPhone() {
    // Unlock all history messages and mark everything as read
    const historyIds = getHistoryMessageIds();
    for (const id of historyIds) {
      unlockMessage(id);
      markMessageRead(id);
    }
    for (const convId of getConversationIds()) {
      markConversationRead(convId);
    }
    const now = Date.now();
    updateState({
      phase: 'phone',
      patternSolved: true,
      startedAt: now,
      surgeryTime: computeSurgeryTime(now),
    });
  }
</script>

{#if state.permanentlyLocked || state.phase === 'gameover'}
  <GameOver />
{:else if state.phase === 'poweroff'}
  <PowerOffSequence oncomplete={triggerGameOver} />
{:else if state.phase === 'intro'}
  <IntroScreen onstart={() => updateState({ phase: 'boot' })} />
{:else if state.phase === 'boot'}
  <BootSequence oncomplete={() => updateState({ phase: 'pattern-lock' })} />
{:else if state.phase === 'pattern-lock'}
  <PatternLock onsolved={startPhone} />
{:else if state.phase === 'phone'}
  <PhoneShell />
{/if}

<style>
  :global(#app) {
    width: 100%;
    height: 100%;
    overflow: hidden;
    position: relative;
  }
</style>
