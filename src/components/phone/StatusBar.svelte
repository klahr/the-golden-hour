<script lang="ts">
  import { formatTime, getBatteryPercent } from '../../lib/engine/clock.svelte';
  import { getState } from '../../lib/state/game-state.svelte';

  let time: string = $state(formatTime());
  let battery: number = $state(100);

  $effect(() => {
    const interval = setInterval(() => {
      time = formatTime();
      const gs = getState();
      battery = gs.startedAt ? getBatteryPercent() : 100;
    }, 1000);
    return () => clearInterval(interval);
  });

  let batteryColor = $derived(
    battery > 50 ? 'var(--battery-green)' :
    battery > 20 ? 'var(--battery-yellow)' :
    'var(--battery-red)'
  );
</script>

<div class="status-bar">
  <div class="left">
    <span class="time">{time}</span>
  </div>
  <div class="center">
    <div class="notch"></div>
  </div>
  <div class="right">
    <svg class="signal" viewBox="0 0 20 14" fill="currentColor">
      <rect x="0" y="10" width="3" height="4" fill="#fff"/>
      <rect x="5" y="7" width="3" height="7" fill="#fff"/>
      <rect x="10" y="4" width="3" height="10" fill="#555"/>
      <rect x="15" y="0" width="3" height="14" fill="#555"/>
    </svg>
    <span class="carrier">Telia</span>
    <div class="battery-wrapper">
      <div class="battery-shell">
        <div class="battery-fill" style:width="{battery}%" style:background={batteryColor}></div>
      </div>
      <span class="battery-text" style:color={batteryColor}>{battery}%</span>
    </div>
  </div>
</div>

<style>
  .status-bar {
    height: var(--status-bar-height);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    background: #000;
    color: #fff;
    font-size: 14px;
    font-weight: 600;
    flex-shrink: 0;
    position: relative;
    z-index: 100;
  }

  .left, .right {
    display: flex;
    align-items: center;
    gap: 6px;
    flex: 1;
  }

  .right {
    justify-content: flex-end;
  }

  .center {
    flex: 0 0 auto;
  }

  .notch {
    width: 120px;
    height: 28px;
    background: #000;
    border-radius: 0 0 18px 18px;
  }

  .time {
    font-size: 15px;
    font-weight: 600;
    letter-spacing: 0.5px;
  }

  .signal {
    width: 18px;
    height: 14px;
  }

  .carrier {
    font-size: 12px;
    font-weight: 400;
    color: #999;
  }

  .battery-wrapper {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .battery-shell {
    width: 24px;
    height: 11px;
    border: 1px solid #666;
    border-radius: 2px;
    padding: 1px;
    position: relative;
  }

  .battery-shell::after {
    content: '';
    position: absolute;
    right: -3px;
    top: 2px;
    width: 2px;
    height: 5px;
    background: #666;
    border-radius: 0 1px 1px 0;
  }

  .battery-fill {
    height: 100%;
    border-radius: 1px;
    transition: width 1s linear, background 1s linear;
  }

  .battery-text {
    font-size: 12px;
    font-weight: 400;
    min-width: 28px;
    text-align: right;
  }
</style>
