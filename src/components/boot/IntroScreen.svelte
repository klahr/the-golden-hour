<script lang="ts">
  interface Props {
    onstart: () => void;
  }
  let { onstart }: Props = $props();

  let step: number = $state(0);
  // 0: darkness
  // 1: opening text — setting the scene
  // 2: the phone — you notice it on the ground
  // 3: notifications — glimpse of a life
  // 4: first choice — ropa or plocka upp
  // 5: second choice — ropa or behåll
  // 6: good ending

  $effect(() => {
    const timers = [
      setTimeout(() => step = 1, 400),
      setTimeout(() => step = 2, 9000),
      setTimeout(() => step = 3, 14000),
      setTimeout(() => step = 4, 19000),
    ];
    return () => timers.forEach(clearTimeout);
  });

  function pickedUp() {
    step = 5;
  }

  function goodEnding() {
    step = 6;
  }
</script>

<div class="intro" class:visible={step >= 1}>
  <div class="ambient"></div>

  {#if step >= 1 && step <= 4}
    <div class="scene">
      <!-- Opening narration -->
      <div class="narration" class:fade-out={step >= 2}>
        <p class="line line-1">Mellan Blomsterringen och Granit.</p>
        <p class="line line-2">Någon framför dig tappar något på trottoaren.</p>
        <p class="line line-3">Hon fortsätter gå.</p>
      </div>

      <!-- The phone -->
      <div class="phone-scene" class:visible={step >= 2} class:shift-up={step >= 3}>
        <p class="phone-text">En mobil. Skärmen lyser fortfarande.</p>
      </div>

      <!-- Notification glimpses -->
      <div class="notifications" class:visible={step >= 3}>
        <div class="notif notif-1">
          <img class="notif-photo" src="/photos/sara.jpg" alt="Sara" />
          <div class="notif-content">
            <span class="notif-sender">Sara B.</span>
            <span class="notif-body">HAHA skickade bilderna från festen. du e helt galen fia 📸😂</span>
          </div>
        </div>
        <div class="notif notif-2">
          <img class="notif-photo" src="/photos/mamma.jpg" alt="Mamma" />
          <div class="notif-content">
            <span class="notif-sender">Mamma</span>
            <span class="notif-body">Ring mig gumman. Det handlar om Vincent.</span>
          </div>
        </div>
      </div>

      <!-- The choice -->
      <div class="choice-section" class:visible={step >= 4}>
        <p class="choice-prompt">Hon är bara några meter bort.</p>
        <div class="choice-buttons">
          <button class="choice-btn return-btn" onclick={goodEnding}>
            Ropa efter henne
          </button>
          <button class="choice-btn keep-btn" onclick={pickedUp}>
            Plocka upp mobilen
          </button>
        </div>
      </div>
    </div>

  {:else if step === 5}
    <!-- Second choice: new page -->
    <div class="second-choice">
      <p class="second-choice-text">Du håller hennes mobil i handen.</p>
      <p class="second-choice-subtext">Hon har inte märkt något.</p>
      <div class="choice-buttons">
        <button class="choice-btn return-btn" onclick={goodEnding}>
          Ropa efter henne
        </button>
        <button class="choice-btn keep-btn" onclick={onstart}>
          Behåll den
        </button>
      </div>
    </div>

  {:else if step === 6}
    <!-- Good ending -->
    <div class="ending">
      <p class="ending-line ending-1">Hon vänder sig om.</p>
      <p class="ending-line ending-2">&laquo;&thinsp;Åh herregud, tack så mycket!&thinsp;&raquo;</p>
      <p class="ending-line ending-3">Hon ler. Tar mobilen. Skyndar iväg.</p>
      <div class="ending-coda">
        <p class="ending-line ending-4">Du går vidare.</p>
        <p class="ending-line ending-5">Du kommer aldrig att få veta vad som hände sen.</p>
        <p class="ending-line ending-6">Det behöver du inte heller.</p>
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
    transition: opacity 1.2s ease;
    padding: 40px 28px;
    overflow: hidden;
    position: relative;
  }

  .intro.visible {
    opacity: 1;
  }

  /* Warm ambient glow — golden hour feel */
  .ambient {
    position: absolute;
    inset: 0;
    background:
      radial-gradient(ellipse 60% 50% at 50% 110%, rgba(200, 140, 60, 0.06) 0%, transparent 70%),
      radial-gradient(ellipse 80% 40% at 50% 100%, rgba(180, 100, 40, 0.04) 0%, transparent 60%);
    pointer-events: none;
  }

  /* Scene container */
  .scene {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 32px;
    max-width: 340px;
    width: 100%;
    position: relative;
    z-index: 1;
  }

  /* Opening narration */
  .narration {
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 16px;
    transition: opacity 1.5s ease, transform 1.5s ease;
  }

  .narration.fade-out {
    opacity: 0.3;
    transform: translateY(-8px);
  }

  .line {
    color: rgba(255, 255, 255, 0.88);
    font-size: 17px;
    font-weight: 300;
    line-height: 1.6;
    letter-spacing: 0.2px;
    opacity: 0;
    animation: revealLine 1.8s ease forwards;
  }

  .line-1 {
    font-size: 22px;
    color: rgba(255, 255, 255, 0.95);
    font-weight: 400;
    letter-spacing: 0.5px;
    animation-delay: 0s;
  }

  .line-2 {
    animation-delay: 2.5s;
  }

  .line-3 {
    animation-delay: 5.5s;
    color: rgba(255, 255, 255, 0.65);
    font-style: italic;
  }

  @keyframes revealLine {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* Phone scene */
  .phone-scene {
    display: flex;
    flex-direction: column;
    align-items: center;
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 1.5s ease, transform 1.5s ease;
  }

  .phone-scene.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .phone-scene.shift-up {
    transform: translateY(-6px);
  }

  .phone-text {
    font-size: 15px;
    color: rgba(255, 255, 255, 0.75);
    font-weight: 300;
    text-align: center;
    line-height: 1.5;
    letter-spacing: 0.2px;
  }

  /* Notifications */
  .notifications {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
    opacity: 0;
    transform: translateY(10px);
    transition: opacity 1.5s ease, transform 1.5s ease;
  }

  .notifications.visible {
    opacity: 1;
    transform: translateY(0);
  }

  .notif {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.06);
    border-radius: 14px;
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
  }

  .notifications.visible .notif-1 {
    animation: slideNotif 1s ease both;
    animation-delay: 0s;
  }

  .notifications.visible .notif-2 {
    animation: slideNotif 1s ease both;
    animation-delay: 0.8s;
  }

  @keyframes slideNotif {
    from {
      opacity: 0;
      transform: translateY(6px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .notif-photo {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    object-fit: cover;
    flex-shrink: 0;
  }

  .notif-content {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .notif-sender {
    font-size: 13px;
    font-weight: 600;
    color: rgba(255, 255, 255, 0.95);
    letter-spacing: 0.1px;
  }

  .notif-body {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.6);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.3;
  }

  /* Choice section */
  .choice-section {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    width: 100%;
    opacity: 0;
    transform: translateY(8px);
    transition: opacity 1.5s ease, transform 1.5s ease;
    pointer-events: none;
  }

  .choice-section.visible {
    opacity: 1;
    transform: translateY(0);
    pointer-events: auto;
  }

  .choice-prompt {
    font-size: 15px;
    color: rgba(255, 255, 255, 0.7);
    font-weight: 300;
    text-align: center;
    letter-spacing: 0.2px;
  }

  .choice-buttons {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 100%;
  }

  .choice-btn {
    width: 100%;
    padding: 16px 20px;
    font-size: 16px;
    font-weight: 500;
    border-radius: 14px;
    cursor: pointer;
    font-family: var(--font-system);
    transition: all 0.2s ease;
    letter-spacing: 0.1px;
  }

  .choice-btn:active {
    transform: scale(0.97);
  }

  .return-btn {
    background: rgba(52, 199, 89, 0.1);
    border: 1px solid rgba(52, 199, 89, 0.25);
    color: #34c759;
  }

  .return-btn:active {
    background: rgba(52, 199, 89, 0.2);
  }

  .keep-btn {
    background: transparent;
    border: 1px solid rgba(255, 255, 255, 0.15);
    color: rgba(255, 255, 255, 0.6);
  }

  .keep-btn:active {
    background: rgba(255, 255, 255, 0.05);
    color: rgba(255, 255, 255, 0.75);
  }

  /* Second choice page */
  .second-choice {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 16px;
    max-width: 340px;
    width: 100%;
    position: relative;
    z-index: 1;
    animation: revealLine 1.5s ease forwards;
  }

  .second-choice-text {
    font-size: 18px;
    color: rgba(255, 255, 255, 0.9);
    font-weight: 300;
    letter-spacing: 0.2px;
    line-height: 1.6;
  }

  .second-choice-subtext {
    font-size: 15px;
    color: rgba(255, 255, 255, 0.5);
    font-weight: 300;
    font-style: italic;
    margin-bottom: 12px;
  }

  .second-choice .choice-buttons {
    opacity: 0;
    animation: revealLine 1.5s ease forwards;
    animation-delay: 1.5s;
  }

  /* Good ending */
  .ending {
    display: flex;
    flex-direction: column;
    align-items: center;
    text-align: center;
    gap: 14px;
    max-width: 300px;
    position: relative;
    z-index: 1;
  }

  .ending-line {
    font-weight: 300;
    line-height: 1.6;
    opacity: 0;
    animation: revealLine 1s ease forwards;
  }

  .ending-1 {
    font-size: 17px;
    color: rgba(255, 255, 255, 0.85);
    animation-delay: 0s;
  }

  .ending-2 {
    font-size: 18px;
    color: rgba(255, 255, 255, 0.92);
    font-style: italic;
    animation-delay: 1.2s;
  }

  .ending-3 {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.7);
    animation-delay: 2.8s;
  }

  .ending-coda {
    display: flex;
    flex-direction: column;
    gap: 12px;
    margin-top: 28px;
    opacity: 0;
    animation: revealLine 2s ease forwards;
    animation-delay: 4.5s;
  }

  .ending-4 {
    font-size: 16px;
    color: rgba(255, 255, 255, 0.65);
    animation: none;
    opacity: 1;
  }

  .ending-5 {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.45);
    font-style: italic;
    animation: none;
    opacity: 1;
  }

  .ending-6 {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.38);
    font-style: italic;
    animation: none;
    opacity: 1;
  }
</style>
