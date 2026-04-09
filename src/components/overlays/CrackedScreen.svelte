<script lang="ts">
  let canvas: HTMLCanvasElement;

  function drawCracks(ctx: CanvasRenderingContext2D, w: number, h: number) {
    ctx.clearRect(0, 0, w, h);

    // Impact point - upper left area
    const ix = w * 0.15;
    const iy = h * 0.09;

    // Draw impact zone glow
    const glow = ctx.createRadialGradient(ix, iy, 0, ix, iy, w * 0.15);
    glow.addColorStop(0, 'rgba(255,255,255,0.18)');
    glow.addColorStop(0.4, 'rgba(255,255,255,0.06)');
    glow.addColorStop(1, 'transparent');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(ix, iy, w * 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Impact rings
    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(ix, iy, 12, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.15)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(ix, iy, 28, 0, Math.PI * 2);
    ctx.stroke();

    // Impact bright dot
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath();
    ctx.arc(ix, iy, 5, 0, Math.PI * 2);
    ctx.fill();

    // Crack line helper
    function crackLine(
      points: [number, number][],
      width: number,
      opacity: number,
      branches?: { at: number; angle: number; len: number; width: number; opacity: number }[]
    ) {
      // Shadow/glow
      ctx.strokeStyle = `rgba(255,255,255,${opacity * 0.2})`;
      ctx.lineWidth = width + 4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
      }
      ctx.stroke();

      // Main line
      ctx.strokeStyle = `rgba(255,255,255,${opacity})`;
      ctx.lineWidth = width;
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
      }
      ctx.stroke();

      // Branches
      if (branches) {
        for (const b of branches) {
          const idx = Math.min(Math.floor(b.at * (points.length - 1)), points.length - 2);
          const t = b.at * (points.length - 1) - idx;
          const sx = points[idx][0] + (points[idx + 1][0] - points[idx][0]) * t;
          const sy = points[idx][1] + (points[idx + 1][1] - points[idx][1]) * t;
          const rad = b.angle * Math.PI / 180;
          const segments = 3 + Math.floor(Math.random() * 3);
          const branchPts: [number, number][] = [[sx, sy]];
          let cx = sx, cy = sy;
          for (let i = 0; i < segments; i++) {
            const segLen = b.len / segments;
            const jitter = (Math.random() - 0.5) * 0.4;
            cx += Math.cos(rad + jitter) * segLen;
            cy += Math.sin(rad + jitter) * segLen;
            branchPts.push([cx, cy]);
          }

          ctx.strokeStyle = `rgba(255,255,255,${b.opacity * 0.15})`;
          ctx.lineWidth = b.width + 3;
          ctx.beginPath();
          ctx.moveTo(branchPts[0][0], branchPts[0][1]);
          for (const p of branchPts.slice(1)) ctx.lineTo(p[0], p[1]);
          ctx.stroke();

          ctx.strokeStyle = `rgba(255,255,255,${b.opacity})`;
          ctx.lineWidth = b.width;
          ctx.beginPath();
          ctx.moveTo(branchPts[0][0], branchPts[0][1]);
          for (const p of branchPts.slice(1)) ctx.lineTo(p[0], p[1]);
          ctx.stroke();
        }
      }
    }

    // ====== MAIN CRACK — top-left to bottom-right ======
    crackLine(
      [
        [ix, iy],
        [w * 0.22, h * 0.16],
        [w * 0.30, h * 0.25],
        [w * 0.27, h * 0.35],
        [w * 0.32, h * 0.45],
        [w * 0.35, h * 0.52],
        [w * 0.39, h * 0.63],
        [w * 0.43, h * 0.72],
        [w * 0.47, h * 0.82],
        [w * 0.52, h * 0.92],
        [w * 0.55, h * 0.98],
      ],
      2.5, 0.65,
      [
        { at: 0.15, angle: -60, len: w * 0.18, width: 1.3, opacity: 0.4 },
        { at: 0.15, angle: 150, len: w * 0.12, width: 1.1, opacity: 0.3 },
        { at: 0.3, angle: 20, len: w * 0.35, width: 1.4, opacity: 0.4 },
        { at: 0.3, angle: -150, len: w * 0.15, width: 1, opacity: 0.25 },
        { at: 0.45, angle: -140, len: w * 0.18, width: 1, opacity: 0.25 },
        { at: 0.45, angle: 30, len: w * 0.3, width: 1.2, opacity: 0.35 },
        { at: 0.55, angle: 15, len: w * 0.35, width: 1.3, opacity: 0.35 },
        { at: 0.55, angle: -160, len: w * 0.14, width: 0.9, opacity: 0.22 },
        { at: 0.7, angle: -145, len: w * 0.16, width: 0.9, opacity: 0.22 },
        { at: 0.7, angle: 25, len: w * 0.28, width: 1.1, opacity: 0.3 },
        { at: 0.85, angle: 10, len: w * 0.3, width: 1, opacity: 0.25 },
        { at: 0.85, angle: -155, len: w * 0.14, width: 0.8, opacity: 0.2 },
      ]
    );

    // ====== SECOND CRACK — to the right ======
    crackLine(
      [
        [ix, iy],
        [w * 0.28, h * 0.10],
        [w * 0.42, h * 0.08],
        [w * 0.58, h * 0.11],
        [w * 0.73, h * 0.09],
        [w * 0.85, h * 0.13],
        [w * 0.95, h * 0.11],
      ],
      2, 0.5,
      [
        { at: 0.3, angle: 100, len: h * 0.08, width: 1, opacity: 0.3 },
        { at: 0.5, angle: 85, len: h * 0.1, width: 1, opacity: 0.28 },
        { at: 0.5, angle: -80, len: h * 0.05, width: 0.8, opacity: 0.2 },
        { at: 0.7, angle: 95, len: h * 0.08, width: 0.9, opacity: 0.25 },
        { at: 0.85, angle: -70, len: h * 0.04, width: 0.7, opacity: 0.18 },
      ]
    );

    // ====== THIRD CRACK — down the left edge ======
    crackLine(
      [
        [ix, iy],
        [w * 0.09, h * 0.16],
        [w * 0.05, h * 0.25],
        [w * 0.04, h * 0.35],
        [w * 0.03, h * 0.45],
        [w * 0.02, h * 0.56],
        [w * 0.01, h * 0.65],
      ],
      1.8, 0.4,
      [
        { at: 0.25, angle: -10, len: w * 0.08, width: 0.8, opacity: 0.2 },
        { at: 0.5, angle: -20, len: w * 0.06, width: 0.7, opacity: 0.18 },
        { at: 0.75, angle: -15, len: w * 0.05, width: 0.6, opacity: 0.15 },
      ]
    );

    // ====== FOURTH CRACK — upper right diagonal ======
    crackLine(
      [
        [ix, iy],
        [w * 0.10, h * 0.04],
        [w * 0.08, h * 0.01],
      ],
      1.5, 0.4,
      []
    );

    // ====== Spider web short spokes from impact ======
    const spokes = [
      { angle: -30, len: w * 0.08 },
      { angle: -80, len: w * 0.06 },
      { angle: 160, len: w * 0.07 },
      { angle: 200, len: w * 0.05 },
      { angle: 120, len: w * 0.06 },
    ];
    for (const spoke of spokes) {
      const rad = spoke.angle * Math.PI / 180;
      const ex = ix + Math.cos(rad) * spoke.len;
      const ey = iy + Math.sin(rad) * spoke.len;
      ctx.strokeStyle = 'rgba(255,255,255,0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ix, iy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }

    // ====== Second impact — lower right ======
    const ix2 = w * 0.82;
    const iy2 = h * 0.72;

    const glow2 = ctx.createRadialGradient(ix2, iy2, 0, ix2, iy2, w * 0.08);
    glow2.addColorStop(0, 'rgba(255,255,255,0.1)');
    glow2.addColorStop(1, 'transparent');
    ctx.fillStyle = glow2;
    ctx.beginPath();
    ctx.arc(ix2, iy2, w * 0.08, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.arc(ix2, iy2, 3, 0, Math.PI * 2);
    ctx.fill();

    const spokes2 = [
      { angle: -40, len: w * 0.12, width: 1.2, opacity: 0.3 },
      { angle: 30, len: w * 0.15, width: 1.1, opacity: 0.28 },
      { angle: 140, len: w * 0.1, width: 1, opacity: 0.25 },
      { angle: -120, len: w * 0.11, width: 1, opacity: 0.22 },
      { angle: 80, len: w * 0.08, width: 0.8, opacity: 0.2 },
      { angle: -160, len: w * 0.09, width: 0.8, opacity: 0.2 },
    ];
    for (const s of spokes2) {
      const rad = s.angle * Math.PI / 180;
      const segments = 3;
      let cx = ix2, cy = iy2;
      ctx.strokeStyle = `rgba(255,255,255,${s.opacity})`;
      ctx.lineWidth = s.width;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      for (let i = 0; i < segments; i++) {
        const jitter = (Math.random() - 0.5) * 0.3;
        cx += Math.cos(rad + jitter) * (s.len / segments);
        cy += Math.sin(rad + jitter) * (s.len / segments);
        ctx.lineTo(cx, cy);
      }
      ctx.stroke();
    }
  }

  $effect(() => {
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    const ctx = canvas.getContext('2d')!;
    ctx.scale(dpr, dpr);
    drawCracks(ctx, rect.width, rect.height);
  });
</script>

<canvas class="crack-overlay" bind:this={canvas}></canvas>

<style>
  .crack-overlay {
    position: fixed;
    inset: 0;
    width: 100%;
    height: 100%;
    z-index: 9999;
    pointer-events: none;
  }
</style>
