<script lang="ts">
  import { glitchKey, type GlitchResult } from '../../../lib/engine/glitch';
  import { vibrateGlitch, vibrateShort, vibrateCrack } from '../../../lib/engine/haptics';

  interface Props {
    oninput: (key: string) => void;
  }
  let { oninput }: Props = $props();

  let lastGlitch = $state<GlitchResult | null>(null);
  let shiftActive = $state(false);
  let jitter = $state(false);

  const rows = [
    ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p', '\u00e5'],
    ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l', '\u00f6', '\u00e4'],
    ['z', 'x', 'c', 'v', 'b', 'n', 'm'],
  ];

  function pressKey(key: string) {
    const displayKey = shiftActive ? key.toUpperCase() : key;
    const result = glitchKey(displayKey);
    lastGlitch = result;

    if (result.type === 'correct') {
      vibrateShort();
      oninput(result.output!);
    } else if (result.type === 'dead') {
      vibrateCrack();
      jitter = true;
      setTimeout(() => jitter = false, 100);
    } else {
      vibrateGlitch();
      jitter = true;
      setTimeout(() => jitter = false, 100);
      if (result.output) {
        oninput(result.output);
      }
    }

    if (shiftActive) shiftActive = false;
  }

  function pressBackspace() {
    const result = glitchKey('Backspace');
    if (result.output === 'Backspace') {
      vibrateShort();
      oninput('Backspace');
    } else {
      vibrateCrack();
      jitter = true;
      setTimeout(() => jitter = false, 100);
    }
  }

  function pressSpace() {
    const result = glitchKey(' ');
    if (result.output === ' ') {
      vibrateShort();
      oninput(' ');
    } else {
      vibrateCrack();
    }
  }
</script>

<div class="keyboard" class:jitter>
  {#each rows as row, rowIndex}
    <div class="key-row">
      {#if rowIndex === 2}
        <button class="key func" class:active={shiftActive} onclick={() => shiftActive = !shiftActive}>
          &#8679;
        </button>
      {/if}
      {#each row as key}
        <button
          class="key"
          class:glitch-flash={lastGlitch && lastGlitch.type !== 'correct' && lastGlitch.output === key}
          onclick={() => pressKey(key)}
        >
          {shiftActive ? key.toUpperCase() : key}
        </button>
      {/each}
      {#if rowIndex === 2}
        <button class="key func" onclick={pressBackspace}>
          &#9003;
        </button>
      {/if}
    </div>
  {/each}
  <div class="key-row bottom">
    <button class="key space" onclick={pressSpace}>mellanslag</button>
    <button class="key send-key" onclick={() => oninput('Send')}>Skicka</button>
  </div>
</div>

<style>
  .keyboard {
    background: #cfd1d6;
    padding: 8px 3px 6px;
    flex-shrink: 0;
    transition: transform 0.08s ease;
  }

  .keyboard.jitter {
    transform: translate(1px, -1px);
  }

  .key-row {
    display: flex;
    justify-content: center;
    gap: 5px;
    margin-bottom: 8px;
  }

  .key-row.bottom {
    gap: 6px;
    margin-bottom: 0;
  }

  .key {
    height: 43px;
    min-width: 28px;
    flex: 1;
    max-width: 34px;
    border: none;
    border-radius: 5px;
    background: #fff;
    color: #000;
    font-size: 22px;
    font-weight: 400;
    font-family: var(--font-system);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 0 #898a8d;
    transition: background 0.08s ease;
    letter-spacing: -0.3px;
  }

  .key:active {
    background: #b8b9bc;
  }

  .key.func {
    max-width: 44px;
    font-size: 18px;
    background: #adb0b8;
    box-shadow: 0 1px 0 #868789;
  }

  .key.func.active {
    background: #fff;
    box-shadow: 0 1px 0 #898a8d;
  }

  .key.space {
    flex: 3;
    max-width: none;
    font-size: 15px;
    color: #000;
    letter-spacing: 0;
  }

  .key.send-key {
    flex: 1;
    max-width: none;
    background: var(--accent);
    color: #fff;
    font-size: 15px;
    font-weight: 600;
    box-shadow: 0 1px 0 #005ecb;
    letter-spacing: 0;
  }

  .key.glitch-flash {
    background: rgba(255, 59, 48, 0.25);
  }
</style>
