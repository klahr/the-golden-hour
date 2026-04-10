<script lang="ts">
  import { vibrateShort, vibrateError, vibrateSuccess } from '../../lib/engine/haptics';
  import CrackedScreen from '../overlays/CrackedScreen.svelte';

  interface Props {
    onsolved: () => void;
  }
  let { onsolved }: Props = $props();

  // The correct pattern: L-shape (top-left down then right along bottom)
  // Grid positions:
  // 0 1 2
  // 3 4 5
  // 6 7 8
  const CORRECT_PATTERN = [0, 3, 6, 7, 8];
  // Dead zones (cracked screen areas) - dot 2 and 5 are "broken"
  const DEAD_ZONES = new Set([2, 5]);

  const DOT_POSITIONS = [
    { x: 75, y: 75 },   // 0
    { x: 150, y: 75 },  // 1
    { x: 225, y: 75 },  // 2
    { x: 75, y: 150 },  // 3
    { x: 150, y: 150 }, // 4
    { x: 225, y: 150 }, // 5
    { x: 75, y: 225 },  // 6
    { x: 150, y: 225 }, // 7
    { x: 225, y: 225 }, // 8
  ];

  let currentPattern: number[] = $state([]);
  let isDrawing = $state(false);
  let pointerPos = $state({ x: 0, y: 0 });
  let attempts = $state(0);
  let showHint = $state(false);
  let result = $state<'none' | 'success' | 'error'>('none');
  let shaking = $state(false);

  function getDotFromPoint(x: number, y: number): number | null {
    for (let i = 0; i < DOT_POSITIONS.length; i++) {
      const dot = DOT_POSITIONS[i];
      const dx = x - dot.x;
      const dy = y - dot.y;
      if (Math.sqrt(dx * dx + dy * dy) < 35) {
        return i;
      }
    }
    return null;
  }

  function getSvgCoords(e: PointerEvent): { x: number; y: number } {
    const svg = (e.currentTarget as SVGSVGElement).closest('svg')!;
    const rect = svg.getBoundingClientRect();
    const scaleX = 300 / rect.width;
    const scaleY = 300 / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
    };
  }

  function handlePointerDown(e: PointerEvent) {
    const coords = getSvgCoords(e);
    const dot = getDotFromPoint(coords.x, coords.y);
    if (dot !== null && !DEAD_ZONES.has(dot)) {
      isDrawing = true;
      currentPattern = [dot];
      pointerPos = coords;
      vibrateShort();
    }
  }

  function handlePointerMove(e: PointerEvent) {
    if (!isDrawing) return;
    const coords = getSvgCoords(e);
    pointerPos = coords;
    const dot = getDotFromPoint(coords.x, coords.y);
    if (dot !== null && !DEAD_ZONES.has(dot) && !currentPattern.includes(dot)) {
      currentPattern = [...currentPattern, dot];
      vibrateShort();
    }
  }

  function handlePointerUp() {
    if (!isDrawing) return;
    isDrawing = false;
    checkPattern();
  }

  function checkPattern() {
    const isCorrect =
      currentPattern.length === CORRECT_PATTERN.length &&
      currentPattern.every((v, i) => v === CORRECT_PATTERN[i]);

    if (isCorrect) {
      result = 'success';
      vibrateSuccess();
      setTimeout(() => onsolved(), 600);
    } else {
      result = 'error';
      shaking = true;
      vibrateError();
      attempts++;
      if (attempts >= 3) showHint = true;
      setTimeout(() => {
        currentPattern = [];
        result = 'none';
        shaking = false;
      }, 500);
    }
  }

  function getPathD(): string {
    if (currentPattern.length === 0) return '';
    const points = currentPattern.map(i => DOT_POSITIONS[i]);
    let d = `M ${points[0].x} ${points[0].y}`;
    for (let i = 1; i < points.length; i++) {
      d += ` L ${points[i].x} ${points[i].y}`;
    }
    if (isDrawing && currentPattern.length > 0) {
      d += ` L ${pointerPos.x} ${pointerPos.y}`;
    }
    return d;
  }

  function dotColor(i: number): string {
    if (DEAD_ZONES.has(i)) return '#1a1a1a';
    if (result === 'success' && currentPattern.includes(i)) return '#34c759';
    if (result === 'error' && currentPattern.includes(i)) return '#ff3b30';
    if (currentPattern.includes(i)) return '#fff';
    return '#444';
  }

  function lineColor(): string {
    if (result === 'success') return '#34c759';
    if (result === 'error') return '#ff3b30';
    return 'rgba(255,255,255,0.6)';
  }
</script>

<div class="lock-screen">
  <div class="lock-header">
    <div class="time">{new Date().toLocaleTimeString('sv-SE', { hour: '2-digit', minute: '2-digit' })}</div>
    <div class="date">{new Date().toLocaleDateString('sv-SE', { weekday: 'long', day: 'numeric', month: 'long' })}</div>
  </div>

  {#if showHint}
    <div class="hint">
      <div class="hint-icon">&#128221;</div>
      <div class="hint-text">Minnesapp: "Kom ihåg! Mönstret är ett L från övre vänstra hörnet."</div>
    </div>
  {/if}

  <div class="pattern-area" class:shaking>
    <p class="instructions">Rita låsmönstret</p>
    <!-- svelte-ignore a11y_no_static_element_interactions -->
    <svg
      viewBox="0 0 300 300"
      role="application"
      aria-label="Låsmönstergrid"
      onpointerdown={handlePointerDown}
      onpointermove={handlePointerMove}
      onpointerup={handlePointerUp}
      onpointerleave={handlePointerUp}
      style="touch-action: none;"
    >
      <!-- Connection line -->
      {#if currentPattern.length > 0}
        <path
          d={getPathD()}
          fill="none"
          stroke={lineColor()}
          stroke-width="3"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
      {/if}

      <!-- Dots -->
      {#each DOT_POSITIONS as pos, i}
        <circle
          cx={pos.x}
          cy={pos.y}
          r={DEAD_ZONES.has(i) ? 8 : currentPattern.includes(i) ? 14 : 10}
          fill={dotColor(i)}
          opacity={DEAD_ZONES.has(i) ? 0.3 : 1}
        />
        {#if DEAD_ZONES.has(i)}
          <!-- Crack marks on dead zones -->
          <line
            x1={pos.x - 8} y1={pos.y - 8}
            x2={pos.x + 8} y2={pos.y + 8}
            stroke="rgba(255,255,255,0.1)" stroke-width="1"
          />
          <line
            x1={pos.x + 8} y1={pos.y - 8}
            x2={pos.x - 8} y2={pos.y + 8}
            stroke="rgba(255,255,255,0.1)" stroke-width="1"
          />
        {/if}
        {#if currentPattern.includes(i) && !DEAD_ZONES.has(i)}
          <circle
            cx={pos.x}
            cy={pos.y}
            r="20"
            fill="none"
            stroke={lineColor()}
            stroke-width="1"
            opacity="0.3"
          />
        {/if}
      {/each}
    </svg>
  </div>

  <div class="footer">
    {#if attempts > 0 && !showHint}
      <p class="attempt-text">Fel mönster. {3 - attempts} försök kvar.</p>
    {/if}
    <button class="emergency-btn">Nödsamtal</button>
  </div>
  <CrackedScreen />
</div>

<style>
  .lock-screen {
    width: 100%;
    height: 100%;
    background: #000;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    padding: 60px 20px 40px;
  }

  .lock-header {
    text-align: center;
  }

  .time {
    font-size: 64px;
    font-weight: 200;
    color: #fff;
    letter-spacing: 2px;
  }

  .date {
    font-size: 16px;
    color: #999;
    text-transform: capitalize;
    margin-top: 4px;
  }

  .hint {
    background: rgba(255, 255, 255, 0.08);
    border-radius: 12px;
    padding: 12px 16px;
    display: flex;
    align-items: center;
    gap: 10px;
    max-width: 300px;
    animation: fadeIn 0.5s ease;
  }

  .hint-icon {
    font-size: 20px;
    flex-shrink: 0;
  }

  .hint-text {
    font-size: 13px;
    color: #ccc;
    line-height: 1.4;
  }

  .pattern-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  .pattern-area.shaking {
    animation: shake 0.4s ease;
  }

  .instructions {
    font-size: 14px;
    color: #888;
    letter-spacing: 1px;
  }

  svg {
    width: min(280px, 70vw);
    height: min(280px, 70vw);
  }

  .footer {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 16px;
  }

  .attempt-text {
    font-size: 13px;
    color: var(--danger);
  }

  .emergency-btn {
    background: none;
    border: none;
    color: #34c759;
    font-size: 14px;
    font-family: var(--font-system);
    cursor: pointer;
    padding: 8px 16px;
    letter-spacing: 0.5px;
  }

  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    20% { transform: translateX(-6px); }
    40% { transform: translateX(6px); }
    60% { transform: translateX(-4px); }
    80% { transform: translateX(4px); }
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(-10px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>
