<script lang="ts">
  import { vibrateShort } from '../../lib/engine/haptics';

  interface Props {
    oncomplete: () => void;
  }
  let { oncomplete }: Props = $props();

  let step = $state(0); // 0=screen shrink, 1=logo, 2=fade out, 3=done

  $effect(() => {
    vibrateShort();
    const timers = [
      setTimeout(() => step = 1, 600),
      setTimeout(() => step = 2, 2200),
      setTimeout(() => { step = 3; oncomplete(); }, 4000),
    ];
    return () => timers.forEach(clearTimeout);
  });
</script>

<div class="poweroff">
  {#if step === 0}
    <div class="shrink-screen">
      <div class="shrink-line"></div>
    </div>
  {:else if step === 1}
    <div class="logo-screen">
      <div class="logo">NORDIC</div>
      <div class="model">Stanger av...</div>
    </div>
  {:else if step >= 2}
    <div class="fade-out"></div>
  {/if}
</div>

<style>
  .poweroff {
    width: 100%;
    height: 100%;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .shrink-screen {
    width: 100%;
    height: 100%;
    background: #000;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .shrink-line {
    width: 100%;
    height: 2px;
    background: #fff;
    animation: shrinkToLine 0.6s ease-in forwards;
  }

  @keyframes shrinkToLine {
    0% {
      height: 100vh;
      opacity: 0.3;
    }
    60% {
      height: 2px;
      opacity: 1;
    }
    100% {
      height: 0px;
      opacity: 0;
    }
  }

  .logo-screen {
    text-align: center;
    animation: fadeInOut 1.6s ease;
  }

  .logo {
    font-size: 36px;
    font-weight: 200;
    letter-spacing: 12px;
    color: #fff;
    text-transform: uppercase;
    opacity: 0.5;
  }

  .model {
    font-size: 12px;
    color: #444;
    margin-top: 8px;
    letter-spacing: 3px;
  }

  @keyframes fadeInOut {
    0% { opacity: 0; }
    30% { opacity: 1; }
    80% { opacity: 1; }
    100% { opacity: 0; }
  }

  .fade-out {
    width: 100%;
    height: 100%;
    background: #000;
    animation: finalFade 1.8s ease forwards;
  }

  @keyframes finalFade {
    0% { opacity: 0; }
    10% { opacity: 0.05; }
    20% { opacity: 0; }
    30% { opacity: 0.03; }
    100% { opacity: 0; }
  }
</style>
