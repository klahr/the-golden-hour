<script lang="ts">
  import { getState, markMessageRead, markConversationRead } from '../../../lib/state/game-state.svelte';
  import { getConversationMessages, timelineEvents } from '../../../lib/data/messages';
  import { getContact } from '../../../lib/data/contacts';
  import { formatMessageDate, getMessageTimestamp } from '../../../lib/engine/clock.svelte';
  import MessageBubble from './MessageBubble.svelte';
  import GlitchKeyboard from './GlitchKeyboard.svelte';

  const gameState = getState();
  const conversationId = gameState.currentConversation!;
  const contact = getContact(conversationId);

  let messages = $derived(getConversationMessages(conversationId, gameState.unlockedMessages));
  let inputText: string = $state('');
  let sendFailed: boolean = $state(false);
  let messagesEnd: HTMLDivElement;
  let messagesArea: HTMLDivElement;
  let initialScrollDone = false;

  // Mark messages as read on open and keep marking as new ones arrive
  function markAllRead() {
    for (const e of timelineEvents) {
      if (e.conversationId === conversationId && gameState.unlockedMessages.includes(e.id)) {
        markMessageRead(e.id);
      }
    }
    markConversationRead(conversationId);
  }

  $effect(() => {
    // Re-run whenever unlockedMessages changes
    gameState.unlockedMessages;
    markAllRead();

    // Also poll in case reactivity misses an update
    const interval = setInterval(markAllRead, 1000);
    return () => clearInterval(interval);
  });

  $effect(() => {
    if (!messagesEnd || !messages.length) return;
    if (!initialScrollDone) {
      // Scroll to bottom on first open
      messagesEnd.scrollIntoView({ behavior: 'instant' });
      initialScrollDone = true;
      return;
    }
    // Only auto-scroll if user is already near the bottom
    if (messagesArea) {
      const { scrollTop, scrollHeight, clientHeight } = messagesArea;
      if (scrollHeight - scrollTop - clientHeight < 80) {
        messagesEnd.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });

  function handleSend() {
    if (!inputText.trim()) return;
    if (Math.random() < 0.85) {
      sendFailed = true;
      setTimeout(() => sendFailed = false, 2000);
    } else {
      sendFailed = true;
      setTimeout(() => sendFailed = false, 2000);
    }
    inputText = '';
  }

  function handleKeyInput(key: string) {
    if (key === 'Backspace') {
      inputText = inputText.slice(0, -1);
    } else if (key === 'Send') {
      handleSend();
    } else {
      inputText += key;
    }
  }
</script>

<div class="conversation">
  <div class="conv-header">
    <div class="contact-avatar">
      {#if contact.photo}
        <img src={contact.photo} alt={contact.name} />
      {:else}
        {contact.emoji}
      {/if}
    </div>
    <div class="contact-info">
      <div class="contact-name">{contact.name}</div>
      <div class="contact-relation">{contact.relation}</div>
    </div>
  </div>

  <div class="messages-area" bind:this={messagesArea}>
    {#each messages as msg, i}
      {#if i === 0 || new Date(getMessageTimestamp(msg.offsetMinutes)).toDateString() !== new Date(getMessageTimestamp(messages[i - 1].offsetMinutes)).toDateString()}
        <div class="date-separator">
          <span>{formatMessageDate(msg.offsetMinutes)}</span>
        </div>
      {/if}
      <MessageBubble message={msg} />
    {/each}
    <div bind:this={messagesEnd}></div>
  </div>

  {#if sendFailed}
    <div class="send-error">Meddelandet kunde inte skickas</div>
  {/if}

  <div class="input-area">
    <div class="input-display">
      <span class="input-text">{inputText || ''}</span>
      <span class="cursor">|</span>
    </div>
    <button class="send-btn" onclick={handleSend} disabled={!inputText.trim()} aria-label="Skicka meddelande">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M3.4 20.4l17.45-7.48a1 1 0 000-1.84L3.4 3.6a.993.993 0 00-1.39.91L2 9.12c0 .5.37.93.87.99L17 12 2.87 13.88c-.5.07-.87.5-.87 1l.01 4.61c0 .71.73 1.2 1.39.91z"/>
      </svg>
    </button>
  </div>

  <GlitchKeyboard oninput={handleKeyInput} />
</div>

<style>
  .conversation {
    height: 100%;
    display: flex;
    flex-direction: column;
    background: #fff;
  }

  .conv-header {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    background: #f9f9f9;
    border-bottom: 0.5px solid var(--separator);
    flex-shrink: 0;
  }

  .contact-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #e8e8ed;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
    overflow: hidden;
    flex-shrink: 0;
  }

  .contact-avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .contact-name {
    font-size: 16px;
    font-weight: 600;
    color: #000;
    letter-spacing: -0.2px;
  }

  .contact-relation {
    font-size: 12px;
    color: var(--text-secondary);
  }

  .messages-area {
    flex: 1;
    overflow-y: auto;
    padding: 12px 16px;
    display: flex;
    flex-direction: column;
    gap: 4px;
    background: #fff;
  }

  .date-separator {
    text-align: center;
    padding: 8px 0 4px;
  }

  .date-separator span {
    font-size: 12px;
    font-weight: 500;
    color: var(--text-secondary);
    background: rgba(118, 118, 128, 0.08);
    padding: 3px 10px;
    border-radius: 10px;
  }

  .send-error {
    padding: 6px 16px;
    background: rgba(255, 59, 48, 0.08);
    color: var(--danger);
    font-size: 13px;
    font-weight: 500;
    text-align: center;
    flex-shrink: 0;
  }

  .input-area {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    background: #f9f9f9;
    border-top: 0.5px solid var(--separator);
    flex-shrink: 0;
  }

  .input-display {
    flex: 1;
    min-height: 36px;
    background: #fff;
    border: 1px solid #c8c8cd;
    border-radius: 20px;
    padding: 7px 14px;
    font-size: 16px;
    color: #000;
    display: flex;
    align-items: center;
    overflow: hidden;
  }

  .input-text {
    white-space: pre;
  }

  .cursor {
    animation: blink 1s steps(1) infinite;
    color: var(--accent);
    font-weight: 300;
  }

  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }

  .send-btn {
    width: 34px;
    height: 34px;
    border-radius: 50%;
    border: none;
    background: var(--accent);
    color: #fff;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: opacity 0.15s ease;
  }

  .send-btn:disabled {
    opacity: 0.25;
    cursor: default;
  }

  .send-btn svg {
    width: 17px;
    height: 17px;
  }
</style>
