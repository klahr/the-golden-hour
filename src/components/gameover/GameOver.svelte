<script lang="ts">
  let showText = $state(false);
  let showSecondary = $state(false);

  $effect(() => {
    setTimeout(() => showText = true, 2000);
    setTimeout(() => showSecondary = true, 4000);
  });
</script>

<div class="gameover">
  <div class="flicker-in"></div>

  {#if showText}
    <div class="message">
      <p class="primary">Vagbeskrivningen lag i telefonen.</p>
      <p class="primary">Hon hittade aldrig fram.</p>
    </div>
  {/if}

  {#if showSecondary}
    <div class="battery-icon">
      <svg viewBox="0 0 40 24" fill="none">
        <rect x="2" y="4" width="32" height="16" rx="2" stroke="#330000" stroke-width="1"/>
        <rect x="34" y="8" width="4" height="8" rx="1" fill="#330000"/>
      </svg>
    </div>
  {/if}
</div>

<style>
  .gameover {
    width: 100%;
    height: 100%;
    background: #000;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 40px;
    position: relative;
  }

  .flicker-in {
    position: absolute;
    inset: 0;
    background: #000;
    animation: flickerDie 2s ease forwards;
  }

  @keyframes flickerDie {
    0% { opacity: 0; }
    10% { opacity: 1; }
    15% { opacity: 0.5; }
    20% { opacity: 1; }
    30% { opacity: 0.7; }
    40% { opacity: 1; }
    50% { opacity: 0.8; }
    100% { opacity: 0; pointer-events: none; }
  }

  .message {
    text-align: center;
    animation: fadeInSlow 3s ease;
  }

  .primary {
    font-size: 18px;
    font-weight: 300;
    color: rgba(255, 255, 255, 0.12);
    letter-spacing: 1px;
    margin: 4px 0;
    line-height: 1.6;
  }

  .battery-icon {
    animation: fadeInSlow 2s ease;
    opacity: 0.15;
  }

  .battery-icon svg {
    width: 40px;
    height: 24px;
  }

  @keyframes fadeInSlow {
    from { opacity: 0; }
    to { opacity: 1; }
  }
</style>
