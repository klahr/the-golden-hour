<script lang="ts">
  import { vibrateShort } from '../../lib/engine/haptics';

  interface Props {
    oncomplete: () => void;
  }
  let { oncomplete }: Props = $props();

  let step = $state(0); // 0=black, 1=logo, 2=loading, 3=done

  $effect(() => {
    const timers = [
      setTimeout(() => { step = 1; vibrateShort(); }, 1200),
      setTimeout(() => step = 2, 3500),
      setTimeout(() => { step = 3; oncomplete(); }, 8000),
    ];
    return () => timers.forEach(clearTimeout);
  });
</script>

<div class="boot">
  {#if step === 0}
    <div class="black"></div>
  {:else if step === 1}
    <div class="logo-screen">
      <div class="logo">NORDIC</div>
      <div class="model">N7 Pro</div>
    </div>
  {:else if step === 2}
    <div class="loading-screen">
      <div class="logo small">NORDIC</div>
      <div class="progress-bar">
        <div class="progress-fill"></div>
      </div>
      <div class="flicker-overlay"></div>
    </div>
  {/if}
</div>

<style>
  .boot {
    width: 100%;
    height: 100%;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .black {
    width: 100%;
    height: 100%;
    background: #000;
  }

  .logo-screen {
    text-align: center;
    animation: fadeIn 0.8s ease;
  }

  .logo {
    font-size: 36px;
    font-weight: 200;
    letter-spacing: 12px;
    color: #fff;
    text-transform: uppercase;
  }

  .logo.small {
    font-size: 20px;
    letter-spacing: 8px;
    margin-bottom: 40px;
  }

  .model {
    font-size: 12px;
    color: #555;
    margin-top: 8px;
    letter-spacing: 3px;
  }

  .loading-screen {
    text-align: center;
    animation: fadeIn 0.5s ease;
    position: relative;
  }

  .progress-bar {
    width: 160px;
    height: 2px;
    background: #222;
    border-radius: 1px;
    overflow: hidden;
    margin: 0 auto;
  }

  .progress-fill {
    height: 100%;
    background: #fff;
    border-radius: 1px;
    animation: loading 4.5s ease-in-out forwards;
  }

  @keyframes loading {
    0% { width: 0%; }
    30% { width: 40%; }
    60% { width: 65%; }
    90% { width: 90%; }
    100% { width: 100%; }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }

  .flicker-overlay {
    position: absolute;
    inset: -100px;
    background: transparent;
    animation: bootFlicker 0.15s steps(2) 3;
    animation-delay: 1s;
    pointer-events: none;
  }

  @keyframes bootFlicker {
    0%, 100% { background: transparent; }
    50% { background: rgba(255, 255, 255, 0.03); }
  }
</style>
