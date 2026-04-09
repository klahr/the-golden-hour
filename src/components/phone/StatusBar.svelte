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
    <div class="signal">
      <div class="bar" style:height="4px"></div>
      <div class="bar" style:height="7px"></div>
      <div class="bar inactive" style:height="10px"></div>
      <div class="bar inactive" style:height="13px"></div>
    </div>
    <span class="carrier">Telia</span>
    <div class="battery-wrapper">
      <div class="battery-shell">
        <div class="battery-fill" style:width="{battery}%" style:background={batteryColor}></div>
      </div>
      <span class="battery-text">{battery}%</span>
    </div>
  </div>
</div>

<style>
  .status-bar {
    height: var(--status-bar-height);
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 20px;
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
    width: 126px;
    height: 34px;
    background: #000;
    border-radius: 0 0 20px 20px;
  }

  .time {
    font-size: 16px;
    font-weight: 600;
    letter-spacing: 0.3px;
    font-variant-numeric: tabular-nums;
  }

  .signal {
    display: flex;
    align-items: flex-end;
    gap: 1.5px;
    height: 13px;
  }

  .bar {
    width: 3px;
    border-radius: 1px;
    background: #fff;
  }

  .bar.inactive {
    background: rgba(255, 255, 255, 0.3);
  }

  .carrier {
    font-size: 13px;
    font-weight: 400;
    color: rgba(255, 255, 255, 0.5);
  }

  .battery-wrapper {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .battery-shell {
    width: 25px;
    height: 12px;
    border: 1.5px solid rgba(255, 255, 255, 0.4);
    border-radius: 3px;
    padding: 1.5px;
    position: relative;
  }

  .battery-shell::after {
    content: '';
    position: absolute;
    right: -4px;
    top: 2.5px;
    width: 2px;
    height: 5px;
    background: rgba(255, 255, 255, 0.4);
    border-radius: 0 1px 1px 0;
  }

  .battery-fill {
    height: 100%;
    border-radius: 1px;
    transition: width 1s linear, background 1s ease;
  }

  .battery-text {
    font-size: 13px;
    font-weight: 400;
    min-width: 28px;
    text-align: right;
    color: rgba(255, 255, 255, 0.5);
    font-variant-numeric: tabular-nums;
  }
</style>
