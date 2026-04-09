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
        <button class="key shift" class:active={shiftActive} onclick={() => shiftActive = !shiftActive}>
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
        <button class="key backspace" onclick={pressBackspace}>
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
    background: #d1d3d9;
    padding: 6px 4px;
    flex-shrink: 0;
    transition: transform 0.1s;
  }

  .keyboard.jitter {
    transform: translate(1px, -1px);
  }

  .key-row {
    display: flex;
    justify-content: center;
    gap: 4px;
    margin-bottom: 6px;
  }

  .key-row.bottom {
    gap: 6px;
    margin-bottom: 0;
  }

  .key {
    height: 42px;
    min-width: 30px;
    flex: 1;
    max-width: 36px;
    border: none;
    border-radius: 6px;
    background: #fff;
    color: #000;
    font-size: 18px;
    font-family: var(--font-system);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 1px 0 rgba(0, 0, 0, 0.3);
    transition: background 0.1s;
  }

  .key:active {
    background: #bbb;
    transform: scale(1.15);
  }

  .key.shift {
    max-width: 44px;
    font-size: 20px;
    background: #adb0b8;
    color: #000;
  }

  .key.shift.active {
    background: #fff;
  }

  .key.backspace {
    max-width: 44px;
    font-size: 20px;
    background: #adb0b8;
  }

  .key.space {
    flex: 3;
    max-width: none;
    font-size: 14px;
    color: #666;
  }

  .key.send-key {
    flex: 1;
    max-width: none;
    background: var(--bubble-outgoing);
    color: #fff;
    font-size: 14px;
    font-weight: 600;
  }

  .key.glitch-flash {
    background: rgba(255, 59, 48, 0.3);
  }
</style>
