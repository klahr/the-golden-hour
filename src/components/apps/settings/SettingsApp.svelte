<script lang="ts">
  import { getBatteryPercent } from '../../../lib/engine/clock.svelte';
  import { getState, resetGame, updateState } from '../../../lib/state/game-state.svelte';
  import { speedMultiplier } from '../../../lib/state/game-state.svelte';
  import { reconcileAndSchedule } from '../../../lib/engine/scheduler';

  function skipFiveMinutes() {
    const s = getState();
    if (!s.startedAt) return;
    updateState({ startedAt: s.startedAt - 5 * 60 * 1000 });
    reconcileAndSchedule();
  }

  let showResetConfirm = $state(false);

  function handleReset() {
    showResetConfirm = false;
    resetGame();
  }

  let battery = $state(100);

  $effect(() => {
    const interval = setInterval(() => {
      battery = getBatteryPercent();
    }, 1000);
    return () => clearInterval(interval);
  });

  let batteryColor = $derived(
    battery > 50 ? '#30d158' :
    battery > 20 ? '#ffd60a' :
    '#ff453a'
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
      <div class="battery-bar-wrap">
        <div class="battery-bar">
          <div class="battery-fill" style:width="{battery}%" style:background={batteryColor}></div>
        </div>
      </div>
      <div class="setting-row last">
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
        <span class="value">47.3 / 128 GB</span>
      </div>
      <div class="setting-row last">
        <span class="label">Serienummer</span>
        <span class="value mono">NRD-7P-2025-4821</span>
      </div>
    </div>
  </div>

  <div class="section">
    <div class="section-label">UTVECKLARVERKTYG</div>
    <div class="card">
      {#if speedMultiplier > 1}
        <div class="setting-row">
          <span class="label">Tidsmultiplikator</span>
          <span class="value">{speedMultiplier}x</span>
        </div>
      {/if}
      <div class="btn-wrap">
        <button class="debug-btn" onclick={skipFiveMinutes}>Hoppa 5 minuter</button>
      </div>
      <div class="btn-wrap">
        <button class="reset-btn" onclick={() => showResetConfirm = true}>Fabriksåterställning</button>
      </div>
    </div>
  </div>

  {#if showResetConfirm}
    <div class="confirm-overlay" onclick={() => showResetConfirm = false}>
      <!-- svelte-ignore a11y_no_static_element_interactions -->
      <div class="confirm-dialog" onclick={(e) => e.stopPropagation()}>
        <div class="confirm-title">Fabriksåterställning</div>
        <div class="confirm-body">All data kommer att raderas. Detta går inte att ångra.</div>
        <div class="confirm-buttons">
          <button class="confirm-cancel" onclick={() => showResetConfirm = false}>Avbryt</button>
          <button class="confirm-delete" onclick={handleReset}>Radera allt</button>
        </div>
      </div>
    </div>
  {/if}
</div>

<style>
  .settings {
    height: 100%;
    overflow-y: auto;
    background: #f2f2f7;
    padding-bottom: 24px;
  }

  .header {
    padding: 12px 20px 14px;
    position: sticky;
    top: 0;
    background: #f2f2f7;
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
    margin-bottom: 24px;
  }

  .section-label {
    font-size: 13px;
    color: var(--text-secondary);
    padding: 0 20px 6px;
    letter-spacing: 0.5px;
    font-weight: 500;
  }

  .card {
    background: #fff;
    margin: 0 16px;
    border-radius: 14px;
    overflow: hidden;
    box-shadow: 0 0.5px 1px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.04);
  }

  .setting-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 13px 16px;
    border-bottom: 0.5px solid var(--separator);
  }

  .setting-row.last {
    border-bottom: none;
  }

  .label {
    font-size: 16px;
    color: #1c1c1e;
  }

  .value {
    font-size: 16px;
    color: var(--text-secondary);
  }

  .value.mono {
    font-variant-numeric: tabular-nums;
    letter-spacing: 0.5px;
  }

  .battery-bar-wrap {
    padding: 0 16px 10px;
  }

  .battery-bar {
    height: 6px;
    background: #e5e5ea;
    border-radius: 3px;
    overflow: hidden;
  }

  .battery-fill {
    height: 100%;
    border-radius: 3px;
    transition: width 1s linear;
  }

  .btn-wrap {
    padding: 4px 16px 14px;
  }

  .reset-btn {
    width: 100%;
    padding: 12px;
    background: #ff3b30;
    color: #fff;
    border: none;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 600;
    font-family: var(--font-system);
    cursor: pointer;
  }

  .debug-btn {
    width: 100%;
    padding: 12px;
    background: #007aff;
    color: #fff;
    border: none;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 600;
    font-family: var(--font-system);
    cursor: pointer;
  }

  .debug-btn:active,
  .reset-btn:active {
    opacity: 0.8;
  }

  .confirm-overlay {
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.4);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 9999;
    animation: fadeIn 0.2s ease;
  }

  .confirm-dialog {
    background: #fff;
    border-radius: 14px;
    width: 270px;
    overflow: hidden;
    text-align: center;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
  }

  .confirm-title {
    font-size: 17px;
    font-weight: 600;
    color: #000;
    padding: 20px 16px 4px;
  }

  .confirm-body {
    font-size: 13px;
    color: var(--text-secondary);
    padding: 4px 16px 20px;
    line-height: 1.4;
  }

  .confirm-buttons {
    display: flex;
    border-top: 0.5px solid var(--separator);
  }

  .confirm-cancel,
  .confirm-delete {
    flex: 1;
    padding: 12px;
    border: none;
    background: none;
    font-size: 17px;
    font-family: var(--font-system);
    cursor: pointer;
  }

  .confirm-cancel {
    color: #007aff;
    font-weight: 400;
    border-right: 0.5px solid var(--separator);
  }

  .confirm-delete {
    color: #ff3b30;
    font-weight: 600;
  }

  .confirm-cancel:active,
  .confirm-delete:active {
    background: rgba(0, 0, 0, 0.05);
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
</style>
