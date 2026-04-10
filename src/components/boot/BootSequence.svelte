<script lang="ts">
  import { vibrateShort } from '../../lib/engine/haptics';
  import CrackedScreen from '../overlays/CrackedScreen.svelte';

  interface Props {
    oncomplete: () => void;
  }
  let { oncomplete }: Props = $props();

  let step = $state(0);
  // 0: black
  // 1: hardware error text
  // 2: waiting for tap
  // 3: logo
  // 4: loading with artifacts
  // 5: done

  $effect(() => {
    const timers = [
      setTimeout(() => step = 1, 800),
      setTimeout(() => step = 2, 4000),
    ];
    return () => timers.forEach(clearTimeout);
  });

  function continueBootFromTap() {
    if (step !== 2) return;
    vibrateShort();
    step = 3;
    setTimeout(() => step = 4, 2500);
    setTimeout(() => { step = 5; oncomplete(); }, 8000);
  }
</script>

<!-- svelte-ignore a11y_no_static_element_interactions -->
<div class="boot" onclick={continueBootFromTap}>
  {#if step === 0}
    <div class="black"></div>
  {:else if step <= 2}
    <div class="error-screen">
      <div class="error-text">
        <p class="error-line line-1">HARDWARE FAULT DETECTED</p>
        <p class="error-line line-2">Display controller: IRQ timeout</p>
        <p class="error-line line-3">Touch digitizer: partial response</p>
        <p class="error-line line-4">Storage: 2 bad sectors recovered</p>
        {#if step < 2}
          <p class="error-line line-5">Rebooting system...</p>
        {:else}
          <p class="error-line line-tap">Tap screen to continue</p>
        {/if}
      </div>
    </div>
  {:else if step === 3}
    <div class="logo-screen">
      <div class="logo">NORDIC</div>
      <div class="model">N7 Pro</div>
      <div class="scanline"></div>
    </div>
  {:else if step === 4}
    <div class="loading-screen">
      <div class="logo small">NORDIC</div>
      <div class="progress-bar">
        <div class="progress-fill"></div>
      </div>
      <div class="artifact-band"></div>
      <div class="artifact-band band-2"></div>
      <div class="flicker-overlay"></div>
      <div class="glitch-overlay"></div>
    </div>
  {/if}
  <CrackedScreen />
</div>

<style>
  .boot {
    width: 100%;
    height: 100%;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
    position: relative;
  }

  .black {
    width: 100%;
    height: 100%;
    background: #000;
  }

  /* Hardware error screen */
  .error-screen {
    text-align: left;
    padding: 40px 28px;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: flex-start;
    padding-top: 80px;
  }

  .error-text {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .error-line {
    font-family: 'Courier New', monospace;
    font-size: 12px;
    color: rgba(255, 255, 255, 0.6);
    letter-spacing: 0.5px;
    opacity: 0;
    animation: typeIn 0.3s ease forwards;
  }

  .error-line.line-1 {
    color: #ff453a;
    font-weight: 700;
    animation-delay: 0s;
  }

  .error-line.line-2 { animation-delay: 0.5s; }
  .error-line.line-3 { animation-delay: 1.0s; }
  .error-line.line-4 { animation-delay: 1.5s; }

  .error-line.line-5 {
    animation-delay: 2.2s;
    color: rgba(255, 255, 255, 0.4);
    margin-top: 10px;
  }

  .error-line.line-tap {
    animation-delay: 0s;
    color: rgba(255, 255, 255, 0.5);
    margin-top: 10px;
    animation: typeIn 0.3s ease forwards, tapPulse 2s ease-in-out 0.3s infinite;
  }

  @keyframes tapPulse {
    0%, 100% { opacity: 0.5; }
    50% { opacity: 1; }
  }

  @keyframes typeIn {
    from { opacity: 0; transform: translateX(-4px); }
    to { opacity: 1; transform: translateX(0); }
  }

  /* Logo screen */
  .logo-screen {
    text-align: center;
    animation: fadeIn 0.8s ease;
    position: relative;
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

  .scanline {
    position: absolute;
    left: -50px;
    right: -50px;
    height: 2px;
    background: rgba(255, 255, 255, 0.04);
    animation: scanDown 2s linear infinite;
    pointer-events: none;
  }

  @keyframes scanDown {
    0% { top: -20px; }
    100% { top: 120px; }
  }

  /* Loading screen */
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
    animation: loading 5.5s ease-in-out forwards;
  }

  @keyframes loading {
    0% { width: 0%; }
    15% { width: 20%; }
    25% { width: 22%; }
    35% { width: 50%; }
    50% { width: 52%; }
    70% { width: 80%; }
    85% { width: 92%; }
    100% { width: 100%; }
  }

  /* Artifacts */
  .artifact-band {
    position: absolute;
    left: -20px;
    right: -20px;
    height: 3px;
    background: linear-gradient(90deg, transparent 20%, rgba(255, 80, 80, 0.15) 40%, rgba(80, 255, 80, 0.1) 60%, transparent 80%);
    opacity: 0;
    pointer-events: none;
    animation: artifactFlash 4s ease infinite;
  }

  .artifact-band { top: 30%; animation-delay: 0.8s; }
  .artifact-band.band-2 { top: 68%; animation-delay: 2.5s; }

  @keyframes artifactFlash {
    0%, 92%, 100% { opacity: 0; }
    94% { opacity: 1; transform: translateX(-3px); }
    96% { opacity: 0.6; transform: translateX(2px); }
    98% { opacity: 0; }
  }

  .flicker-overlay {
    position: absolute;
    inset: -100px;
    background: transparent;
    animation: bootFlicker 0.12s steps(2) 4;
    animation-delay: 1.2s;
    pointer-events: none;
  }

  @keyframes bootFlicker {
    0%, 100% { background: transparent; }
    50% { background: rgba(255, 255, 255, 0.04); }
  }

  .glitch-overlay {
    position: absolute;
    inset: -100px;
    background: transparent;
    pointer-events: none;
    animation: glitchJump 6s step-end infinite;
  }

  @keyframes glitchJump {
    0%, 94%, 100% { transform: none; opacity: 0; }
    95% { transform: translateX(-2px) skewX(-0.5deg); opacity: 1; background: rgba(255, 0, 0, 0.02); }
    96% { transform: translateX(1px); opacity: 0; }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
</style>
