<script lang="ts">
  import { getContact } from '../../lib/data/contacts';
  import { vibrate } from '../../lib/engine/haptics';
  import type { TimelineEvent } from '../../lib/data/messages';

  interface Props {
    event: TimelineEvent;
    ondismiss: () => void;
  }
  let { event, ondismiss }: Props = $props();

  const contact = getContact(event.contactId);

  let answerAttempts: number = $state(0);
  let declineAttempts: number = $state(0);
  let glitchText: string = $state('');
  let shaking: boolean = $state(false);

  // Vibrate in a ringing pattern while the call is active
  let vibrateInterval: ReturnType<typeof setInterval>;

  $effect(() => {
    vibrateInterval = setInterval(() => {
      vibrate([400, 200, 400, 200]);
    }, 1400);

    // Auto-dismiss after 15 seconds (missed call)
    const timeout = setTimeout(() => {
      ondismiss();
    }, 15000);

    return () => {
      clearInterval(vibrateInterval);
      clearTimeout(timeout);
      vibrate(0); // stop vibration
    };
  });

  function tryAnswer() {
    answerAttempts++;
    shaking = true;
    vibrate([30, 20, 30]);

    const glitches = [
      'Samtalet kunde inte kopplas...',
      'Anslutningsfel',
      'Sk\u00e4rmen svarar inte...',
      'Ber\u00f6ringen registrerades inte',
      'Fel vid anslutning...',
      'Tryck igen...',
    ];
    glitchText = glitches[answerAttempts % glitches.length];

    setTimeout(() => shaking = false, 400);
    setTimeout(() => glitchText = '', 2000);
  }

  function tryDecline() {
    declineAttempts++;
    shaking = true;
    vibrate([20, 10, 20]);

    glitchText = 'Kan inte avvisa...';
    setTimeout(() => shaking = false, 300);
    setTimeout(() => glitchText = '', 1500);
  }
</script>

<div class="call-screen" class:shaking>
  <div class="call-bg"></div>

  <div class="call-content">
    <div class="caller-info">
      <div class="caller-avatar">
        {#if contact.photo}
          <img src={contact.photo} alt={contact.name} />
        {:else}
          {contact.emoji}
        {/if}
      </div>
      <div class="caller-name">{contact.name}</div>
      <div class="caller-label">Inkommande samtal...</div>
    </div>

    {#if glitchText}
      <div class="glitch-msg">{glitchText}</div>
    {/if}

    <div class="call-actions">
      <button class="call-btn decline" onclick={tryDecline} aria-label="Avvisa">
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="18" fill="#ff3b30"/>
          <path d="M12 16 C16 12 24 12 28 16 L26 20 C24 18 16 18 14 20 Z" fill="#fff"/>
        </svg>
        <span>Avvisa</span>
      </button>
      <button class="call-btn answer" onclick={tryAnswer} aria-label="Svara">
        <div class="answer-ring"></div>
        <svg viewBox="0 0 40 40" fill="none">
          <circle cx="20" cy="20" r="18" fill="#34c759"/>
          <path d="M12 24 C16 28 24 28 28 24 L26 20 C24 22 16 22 14 20 Z" fill="#fff"/>
        </svg>
        <span>Svara</span>
      </button>
    </div>
  </div>
</div>

<style>
  .call-screen {
    position: fixed;
    inset: 0;
    z-index: 9997;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    padding: 80px 30px 60px;
    animation: fadeIn 0.3s ease;
  }

  .call-screen.shaking {
    animation: callShake 0.4s ease;
  }

  .call-bg {
    position: absolute;
    inset: 0;
    background: linear-gradient(180deg, #1a1a2e 0%, #0a0a14 100%);
    z-index: -1;
  }

  .call-content {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    height: 100%;
    width: 100%;
    max-width: 320px;
  }

  .caller-info {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 12px;
  }

  .caller-avatar {
    width: 90px;
    height: 90px;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 44px;
    overflow: hidden;
    animation: avatarPulse 2s ease-in-out infinite;
  }

  .caller-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @keyframes avatarPulse {
    0%, 100% { box-shadow: 0 0 0 0 rgba(255, 255, 255, 0.1); }
    50% { box-shadow: 0 0 0 20px rgba(255, 255, 255, 0); }
  }

  .caller-name {
    font-size: 28px;
    font-weight: 300;
    color: #fff;
    letter-spacing: 0.5px;
  }

  .caller-label {
    font-size: 15px;
    color: #888;
    font-weight: 300;
    animation: labelPulse 1.5s ease-in-out infinite;
  }

  @keyframes labelPulse {
    0%, 100% { opacity: 1; }
    50% { opacity: 0.4; }
  }

  .glitch-msg {
    font-size: 13px;
    color: var(--danger);
    text-align: center;
    padding: 8px 16px;
    background: rgba(255, 59, 48, 0.1);
    border-radius: 8px;
    animation: fadeIn 0.3s ease;
  }

  .call-actions {
    display: flex;
    justify-content: space-around;
    width: 100%;
    gap: 40px;
  }

  .call-btn {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
    background: none;
    border: none;
    cursor: pointer;
    font-family: var(--font-system);
    position: relative;
  }

  .call-btn svg {
    width: 64px;
    height: 64px;
  }

  .call-btn span {
    font-size: 14px;
    font-weight: 400;
    letter-spacing: 0.3px;
  }

  .call-btn.decline span {
    color: #ff3b30;
  }

  .call-btn.answer span {
    color: #34c759;
  }

  .call-btn:active {
    transform: scale(0.95);
  }

  .answer-ring {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 64px;
    height: 64px;
    transform: translate(-50%, calc(-50% - 12px));
    border-radius: 50%;
    border: 2px solid rgba(52, 199, 89, 0.4);
    animation: ringPulse 1.5s ease-out infinite;
  }

  @keyframes ringPulse {
    0% { transform: translate(-50%, calc(-50% - 12px)) scale(1); opacity: 1; }
    100% { transform: translate(-50%, calc(-50% - 12px)) scale(1.6); opacity: 0; }
  }

  @keyframes callShake {
    0%, 100% { transform: translateX(0); }
    15% { transform: translateX(-5px); }
    30% { transform: translateX(5px); }
    45% { transform: translateX(-3px); }
    60% { transform: translateX(3px); }
    75% { transform: translateX(-2px); }
    90% { transform: translateX(2px); }
  }

  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
</style>
