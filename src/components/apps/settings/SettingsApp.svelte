<script lang="ts">
  import { getBatteryPercent } from '../../../lib/engine/clock.svelte';
  import { getState, resetGame } from '../../../lib/state/game-state.svelte';
  import { speedMultiplier } from '../../../lib/state/game-state.svelte';

  let battery = $state(100);

  $effect(() => {
    const interval = setInterval(() => {
      battery = getBatteryPercent();
    }, 1000);
    return () => clearInterval(interval);
  });

  let batteryColor = $derived(
    battery > 50 ? 'var(--battery-green)' :
    battery > 20 ? 'var(--battery-yellow)' :
    'var(--battery-red)'
  );
</script>

<div class="settings">
  <div class="header">
    <h1>Installningar</h1>
  </div>

  <div class="section">
    <div class="section-label">BATTERI</div>
    <div class="card">
      <div class="setting-row">
        <span class="label">Batteriniva</span>
        <span class="value" style:color={batteryColor}>{battery}%</span>
      </div>
      <div class="battery-bar">
        <div class="battery-fill" style:width="{battery}%" style:background={batteryColor}></div>
      </div>
      <div class="setting-row">
        <span class="label">Tillstand</span>
        <span class="value">{battery > 20 ? 'Normalt' : battery > 5 ? 'Lagt' : 'Kritiskt'}</span>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-label">OM TELEFONEN</div>
    <div class="card">
      <div class="setting-row">
        <span class="label">Modell</span>
        <span class="value">Nordic N7 Pro</span>
      </div>
      <div class="setting-row">
        <span class="label">Programversion</span>
        <span class="value">NOS 4.2.1</span>
      </div>
      <div class="setting-row">
        <span class="label">Operator</span>
        <span class="value">Telia SE</span>
      </div>
      <div class="setting-row">
        <span class="label">Lagring</span>
        <span class="value">47.3 GB / 128 GB</span>
      </div>
      <div class="setting-row">
        <span class="label">Seriernummer</span>
        <span class="value">NRD-7P-2025-4821</span>
      </div>
    </div>
  </div>

  {#if speedMultiplier > 1}
    <div class="section">
      <div class="section-label">UTVECKLARVERKTYG</div>
      <div class="card">
        <div class="setting-row">
          <span class="label">Tidsmultiplikator</span>
          <span class="value">{speedMultiplier}x</span>
        </div>
        <button class="reset-btn" onclick={resetGame}>Aterstall spelet</button>
      </div>
    </div>
  {/if}
</div>

<style>
  .settings {
    height: 100%;
    overflow-y: auto;
    background: var(--app-bg);
  }

  .header {
    padding: 8px 20px 10px;
    position: sticky;
    top: 0;
    background: var(--app-bg);
    z-index: 10;
  }

  h1 {
    font-size: 34px;
    font-weight: 700;
    color: #000;
    margin: 0;
    letter-spacing: -0.5px;
  }

  .section {
    margin-bottom: 20px;
  }

  .section-label {
    font-size: 12px;
    color: var(--text-secondary);
    padding: 8px 16px 6px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .card {
    background: var(--card-bg);
    margin: 0 16px;
    border-radius: 12px;
    overflow: hidden;
  }

  .setting-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 12px 14px;
    border-bottom: 1px solid var(--separator);
  }

  .setting-row:last-child {
    border-bottom: none;
  }

  .label {
    font-size: 15px;
    color: #000;
  }

  .value {
    font-size: 15px;
    color: var(--text-secondary);
  }

  .battery-bar {
    height: 8px;
    background: #e5e5ea;
    margin: 0 14px 8px;
    border-radius: 4px;
    overflow: hidden;
  }

  .battery-fill {
    height: 100%;
    border-radius: 4px;
    transition: width 1s linear;
  }

  .reset-btn {
    width: calc(100% - 28px);
    margin: 8px 14px 12px;
    padding: 10px;
    background: var(--danger);
    color: #fff;
    border: none;
    border-radius: 8px;
    font-size: 14px;
    font-weight: 600;
    font-family: var(--font-system);
    cursor: pointer;
  }
</style>
