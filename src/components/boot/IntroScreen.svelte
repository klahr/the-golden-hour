<script lang="ts">
  interface Props {
    onstart: () => void;
  }
  let { onstart }: Props = $props();

  let step: number = $state(0);
  // 0: black
  // 1: street scene — you see someone walking away, phone on ground
  // 2: you notice the phone, notifications visible
  // 3: she's getting further away — choice
  // 6: good ending — you gave it back

  let goodEndingType: 'callout' | 'pressbyran' = $state('callout');

  $effect(() => {
    const timers = [
      setTimeout(() => step = 1, 600),
      setTimeout(() => step = 2, 3000),
      setTimeout(() => step = 3, 5500),
    ];
    return () => timers.forEach(clearTimeout);
  });

  function goodEnding(type: 'callout' | 'pressbyran') {
    goodEndingType = type;
    step = 6;
  }
</script>

<div class="intro" class:visible={step >= 1}>

  {#if step < 6}
    <!-- Street scene: figure walking away -->
    <div class="street-scene">
      <div class="figure-area">
        <div class="figure" class:walking={step >= 1} class:far={step >= 3}>
          <svg viewBox="0 0 30 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="15" cy="8" r="6" fill="#555"/>
            <path d="M 20 6 Q 24 4 22 10" stroke="#555" stroke-width="1.5" fill="none"/>
            <rect x="10" y="14" width="10" height="18" rx="3" fill="#555"/>
            <rect x="8" y="32" width="5" height="18" rx="2" fill="#555"/>
            <rect x="17" y="32" width="5" height="18" rx="2" fill="#555"/>
          </svg>
        </div>
        {#if step >= 1 && step < 6}
          <p class="figure-label">En tjej framf&ouml;r dig tappar n&aring;got.</p>
        {/if}
      </div>

      <!-- Phone on the ground -->
      <div class="phone-ground" class:noticed={step >= 2}>
        <svg viewBox="0 0 50 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="4" y="2" width="42" height="76" rx="6" stroke="#444" stroke-width="1.5" fill="#0a0a0a"/>
          <rect x="8" y="10" width="34" height="56" fill="#111"/>
          <line x1="10" y1="12" x2="28" y2="38" stroke="rgba(255,255,255,0.15)" stroke-width="0.5"/>
          <line x1="28" y1="38" x2="22" y2="55" stroke="rgba(255,255,255,0.15)" stroke-width="0.5"/>
          <line x1="28" y1="38" x2="40" y2="48" stroke="rgba(255,255,255,0.1)" stroke-width="0.5"/>
          {#if step >= 2}
            <rect x="9" y="11" width="32" height="20" fill="rgba(80,130,255,0.05)" rx="2"/>
          {/if}
        </svg>
        <div class="ground-glow"></div>
      </div>
    </div>

    <!-- Notification previews -->
    {#if step >= 2 && step < 6}
      <div class="lock-preview fadein">
        <div class="notif-preview">
          <span class="notif-icon">&hearts;&#65039;</span>
          <div class="notif-text">
            <span class="notif-sender">Mamma</span>
            <span class="notif-body">Gumman gl&ouml;mde du nycklarna igen??</span>
          </div>
        </div>
        <div class="notif-preview">
          <span class="notif-icon">&#128102;</span>
          <div class="notif-text">
            <span class="notif-sender">Erik</span>
            <span class="notif-body">FIA!! n&auml;r kommer du o h&auml;lsar p&aring;??</span>
          </div>
        </div>
      </div>
    {/if}

    <!-- First choice: she's still in sight -->
    {#if step === 3}
      <div class="choices fadein">
        <p class="choice-prompt">Hon &auml;r bara n&aring;gra meter bort. Du hinner ropa.</p>
        <div class="choice-buttons">
          <button class="choice-btn right-choice" onclick={() => goodEnding('callout')}>
            &laquo; Urs&auml;kta! Du tappade din telefon! &raquo;
          </button>
          <button class="choice-btn wrong-choice" onclick={onstart}>
            S&auml;g inget. Plocka upp den.
          </button>
        </div>
        <p class="choice-subtext">Du ser vems den &auml;r. Du kan ge tillbaka den nu.</p>
      </div>
    {/if}

  {:else}
    <!-- Good ending -->
    <div class="good-ending fadein">
      <div class="ending-scene">
        <p class="ending-text">Hon v&auml;nder sig om.</p>
        <p class="ending-text delay1">&laquo; &Aring;h herregud, tack s&aring; mycket! &raquo;</p>
        <p class="ending-text delay2">Hon ler. Tar telefonen. Skyndar iv&auml;g.</p>
      </div>

      <div class="ending-result fadein-slow">
        <p class="ending-continue">Du g&aring;r vidare. Det var r&auml;tt sak att g&ouml;ra.</p>
        <p class="ending-quiet">Du kommer aldrig veta vad som h&auml;nde sen.</p>
        <p class="ending-quiet">Det beh&ouml;ver du inte heller.</p>
      </div>
    </div>
  {/if}
</div>

<style>
  .intro {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: #000;
    opacity: 0;
    transition: opacity 1s ease;
    gap: 24px;
    padding: 40px 24px;
    overflow-y: auto;
  }

  .intro.visible {
    opacity: 1;
  }

  .fadein {
    animation: fadeIn 1s ease;
  }

  .fadein-slow {
    animation: fadeIn 2s ease;
    animation-delay: 2.5s;
    animation-fill-mode: both;
  }

  /* Street scene */
  .street-scene {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    position: relative;
  }

  .figure-area {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
    min-height: 100px;
  }

  .figure {
    transition: all 2s ease;
    opacity: 0.7;
  }

  .figure svg {
    width: 30px;
    height: 60px;
  }

  .figure.walking {
    animation: walkAway 8s ease-in forwards;
  }

  .figure.far {
    opacity: 0.35;
    transform: scale(0.6) translateY(-20px);
  }

  @keyframes walkAway {
    0% { opacity: 0.7; transform: scale(1) translateY(0); }
    100% { opacity: 0.35; transform: scale(0.55) translateY(-25px); }
  }

  .figure-label {
    font-size: 14px;
    color: #777;
    font-weight: 300;
    text-align: center;
    letter-spacing: 0.3px;
    animation: fadeIn 1s ease;
  }

  /* Phone on the ground */
  .phone-ground {
    position: relative;
    opacity: 0.4;
    transition: opacity 1s ease;
  }

  .phone-ground.noticed {
    opacity: 1;
  }

  .phone-ground svg {
    width: 50px;
    height: 80px;
    transform: rotate(-8deg);
  }

  .ground-glow {
    position: absolute;
    bottom: -6px;
    left: 50%;
    transform: translateX(-50%);
    width: 50px;
    height: 12px;
    background: radial-gradient(ellipse, rgba(100, 100, 255, 0.1) 0%, transparent 70%);
    animation: pulse-glow 3s ease-in-out infinite;
  }

  @keyframes pulse-glow {
    0%, 100% { opacity: 0.4; }
    50% { opacity: 1; }
  }

  /* Notification previews */
  .lock-preview {
    display: flex;
    flex-direction: column;
    gap: 6px;
    width: 100%;
    max-width: 300px;
  }

  .notif-preview {
    display: flex;
    align-items: center;
    gap: 10px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 12px;
    padding: 10px 12px;
  }

  .notif-icon {
    font-size: 18px;
    flex-shrink: 0;
    width: 30px;
    height: 30px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .notif-text {
    display: flex;
    flex-direction: column;
    gap: 1px;
    min-width: 0;
  }

  .notif-sender {
    font-size: 13px;
    font-weight: 600;
    color: #ccc;
  }

  .notif-body {
    font-size: 12px;
    color: #777;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* Choices */
  .choices {
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 14px;
    width: 100%;
    max-width: 320px;
  }

  .choice-prompt {
    font-size: 14px;
    color: #999;
    font-weight: 300;
  }

  .choice-buttons {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
  }

  .choice-btn {
    width: 100%;
    padding: 14px 20px;
    font-size: 15px;
    border-radius: 12px;
    cursor: pointer;
    font-family: var(--font-system);
    transition: all 0.3s ease;
    letter-spacing: 0.3px;
  }

  .choice-btn.right-choice {
    background: rgba(52, 199, 89, 0.12);
    border: 1px solid rgba(52, 199, 89, 0.3);
    color: #34c759;
  }

  .choice-btn.right-choice:hover {
    background: rgba(52, 199, 89, 0.2);
    border-color: rgba(52, 199, 89, 0.5);
  }

  .choice-btn.right-choice:active {
    transform: scale(0.98);
  }

  .choice-btn.wrong-choice {
    background: none;
    border: 1px solid #333;
    color: #888;
  }

  .choice-btn.wrong-choice:hover {
    border-color: #555;
    color: #aaa;
    background: rgba(255, 255, 255, 0.03);
  }

  .choice-btn.wrong-choice:active {
    transform: scale(0.98);
  }

  .choice-subtext {
    font-size: 12px;
    color: #444;
    font-style: italic;
    font-weight: 300;
    margin-top: 2px;
  }

  /* Good ending */
  .good-ending {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 40px;
    text-align: center;
    max-width: 300px;
  }

  .ending-scene {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .ending-text {
    font-size: 15px;
    color: #888;
    font-weight: 300;
    line-height: 1.5;
    animation: fadeIn 1s ease both;
  }

  .ending-text.delay1 {
    animation-delay: 0.8s;
    color: #aaa;
    font-style: italic;
  }

  .ending-text.delay2 {
    animation-delay: 1.8s;
  }

  .ending-result {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .ending-continue {
    font-size: 15px;
    color: #666;
    font-weight: 300;
  }

  .ending-quiet {
    font-size: 13px;
    color: #3a3a3a;
    font-weight: 300;
    font-style: italic;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>
