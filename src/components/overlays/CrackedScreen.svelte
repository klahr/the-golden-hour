<svg class="crack-overlay" viewBox="0 0 400 800" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">
  <!-- Impact point: upper left -->
  <circle cx="60" cy="80" r="6" fill="rgba(255,255,255,0.25)"/>
  <circle cx="60" cy="80" r="14" fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="0.8"/>
  <circle cx="60" cy="80" r="28" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="0.5"/>

  <!-- Main crack from impact — thick, bright -->
  <path d="M 60 80 L 90 130 L 120 200 L 110 280 L 130 360 L 140 420 L 155 500"
    fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="2" stroke-linecap="round"/>
  <path d="M 155 500 L 170 580 L 180 650 L 195 720"
    fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" stroke-linecap="round"/>
  <!-- Shadow/refraction along main crack -->
  <path d="M 62 82 L 92 132 L 122 202 L 112 282 L 132 362 L 142 422 L 157 502"
    fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="4" stroke-linecap="round"/>

  <!-- Secondary fractures from impact -->
  <path d="M 60 80 L 110 60 L 170 55 L 230 70"
    fill="none" stroke="rgba(255,255,255,0.4)" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M 60 80 L 40 130 L 30 190"
    fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M 60 80 L 85 95 L 130 90 L 160 110"
    fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M 60 80 L 30 60 L 10 30"
    fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1" stroke-linecap="round"/>

  <!-- Branch cracks from main line -->
  <path d="M 90 130 L 60 160 L 35 200"
    fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.2" stroke-linecap="round"/>
  <path d="M 90 130 L 130 150 L 170 140"
    fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1" stroke-linecap="round"/>
  <path d="M 120 200 L 170 190 L 220 210 L 270 195"
    fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="1.3" stroke-linecap="round"/>
  <path d="M 120 200 L 80 230 L 60 270"
    fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="1" stroke-linecap="round"/>
  <path d="M 110 280 L 70 300 L 40 340"
    fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="0.8" stroke-linecap="round"/>
  <path d="M 130 360 L 190 340 L 240 350 L 290 330"
    fill="none" stroke="rgba(255,255,255,0.3)" stroke-width="1.1" stroke-linecap="round"/>
  <path d="M 130 360 L 90 380 L 50 400"
    fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9" stroke-linecap="round"/>
  <path d="M 140 420 L 200 440 L 260 430 L 310 450"
    fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="1" stroke-linecap="round"/>
  <path d="M 155 500 L 100 520 L 60 550"
    fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="0.9" stroke-linecap="round"/>
  <path d="M 155 500 L 200 510 L 250 495"
    fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="0.8" stroke-linecap="round"/>
  <path d="M 170 580 L 230 570 L 280 590 L 330 580"
    fill="none" stroke="rgba(255,255,255,0.22)" stroke-width="0.9" stroke-linecap="round"/>
  <path d="M 170 580 L 130 610 L 100 650"
    fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="0.8" stroke-linecap="round"/>

  <!-- Tertiary micro-cracks -->
  <path d="M 110 60 L 130 30" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="0.7"/>
  <path d="M 170 55 L 180 25" fill="none" stroke="rgba(255,255,255,0.18)" stroke-width="0.7"/>
  <path d="M 230 70 L 260 50 L 300 55" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="0.6"/>
  <path d="M 220 210 L 245 250 L 260 280" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="0.6"/>
  <path d="M 240 350 L 265 390" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="0.6"/>
  <path d="M 290 330 L 320 310 L 350 320" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="0.5"/>
  <path d="M 35 200 L 20 240 L 15 280" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="0.5"/>
  <path d="M 195 720 L 210 760 L 230 790" fill="none" stroke="rgba(255,255,255,0.15)" stroke-width="0.6"/>
  <path d="M 195 720 L 170 750 L 150 790" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="0.5"/>

  <!-- Spider web / shatter zone at impact -->
  <radialGradient id="impact-gradient">
    <stop offset="0%" stop-color="rgba(255,255,255,0.2)"/>
    <stop offset="50%" stop-color="rgba(255,255,255,0.05)"/>
    <stop offset="100%" stop-color="transparent"/>
  </radialGradient>
  <circle cx="60" cy="80" r="45" fill="url(#impact-gradient)"/>

  <!-- Subtle glass shard highlights along main crack -->
  <polygon points="90,128 120,198 115,200 85,132" fill="rgba(255,255,255,0.04)"/>
  <polygon points="130,358 155,498 150,500 125,362" fill="rgba(255,255,255,0.03)"/>
</svg>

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
