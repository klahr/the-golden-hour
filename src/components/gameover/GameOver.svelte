<script lang="ts">
  // Battery is always visible
</script>

<div class="gameover">
  <div class="flicker-in"></div>

  <div class="battery-icon">
    <svg viewBox="0 0 60 32" fill="none">
      <rect x="2" y="4" width="48" height="24" rx="3" stroke="rgba(255,255,255,0.25)" stroke-width="1.5"/>
      <rect x="5" y="7" width="3" height="18" rx="1" fill="#ff453a"/>
      <rect x="50" y="10" width="6" height="12" rx="2" fill="rgba(255,255,255,0.2)"/>
    </svg>
  </div>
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
    position: relative;
  }

  .flicker-in {
    position: absolute;
    inset: 0;
    background: #000;
    animation: flickerDie 2.5s ease forwards;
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

  .battery-icon {
    animation: batteryPulse 3s ease-in-out infinite;
  }

  @keyframes batteryPulse {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 1; }
  }

  .battery-icon svg {
    width: 60px;
    height: 32px;
  }
</style>
