<script lang="ts">
  import { getState, markMessageRead } from '../../../lib/state/game-state.svelte';
  import { getConversationMessages } from '../../../lib/data/messages';
  import { getContact } from '../../../lib/data/contacts';
  import MessageBubble from './MessageBubble.svelte';
  import GlitchKeyboard from './GlitchKeyboard.svelte';

  const gameState = getState();
  const conversationId = gameState.currentConversation!;
  const contact = getContact(conversationId);

  let messages = $derived(getConversationMessages(conversationId, gameState.unlockedMessages));
  let inputText: string = $state('');
  let sendFailed: boolean = $state(false);
  let messagesEnd: HTMLDivElement;

  $effect(() => {
    // Mark all messages as read when viewing
    for (const msg of messages) {
      markMessageRead(msg.id);
    }
  });

  $effect(() => {
    // Scroll to bottom when new messages arrive
    if (messagesEnd && messages.length) {
      messagesEnd.scrollIntoView({ behavior: 'smooth' });
    }
  });

  function handleSend() {
    if (!inputText.trim()) return;
    // The send button "fails" most of the time
    if (Math.random() < 0.85) {
      sendFailed = true;
      setTimeout(() => sendFailed = false, 2000);
    } else {
      // Rarely, it "sends" but the message is corrupted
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
    <div class="contact-avatar">{contact.emoji}</div>
    <div class="contact-info">
      <div class="contact-name">{contact.name}</div>
      <div class="contact-relation">{contact.relation}</div>
    </div>
  </div>

  <div class="messages-area">
    {#each messages as msg}
      <MessageBubble message={msg} />
    {/each}
    <div bind:this={messagesEnd}></div>
  </div>

  {#if sendFailed}
    <div class="send-error">Meddelandet kunde inte skickas. Forsok igen.</div>
  {/if}

  <div class="input-area">
    <div class="input-display">
      <span class="input-text">{inputText || ''}</span>
      <span class="cursor">|</span>
    </div>
    <button class="send-btn" onclick={handleSend} disabled={!inputText.trim()} aria-label="Skicka meddelande">
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M2.01 21L23 12 2.01 3 2 10l15 2-15 2z"/>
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
    padding: 8px 16px;
    background: #f8f8f8;
    border-bottom: 1px solid var(--separator);
    flex-shrink: 0;
  }

  .contact-avatar {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    background: #e5e5ea;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 18px;
  }

  .contact-name {
    font-size: 16px;
    font-weight: 600;
    color: #000;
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
    gap: 6px;
    background: #fff;
  }

  .send-error {
    padding: 6px 16px;
    background: rgba(255, 59, 48, 0.1);
    color: var(--danger);
    font-size: 12px;
    text-align: center;
    flex-shrink: 0;
  }

  .input-area {
    display: flex;
    align-items: center;
    gap: 8px;
    padding: 8px 12px;
    background: #f8f8f8;
    border-top: 1px solid var(--separator);
    flex-shrink: 0;
  }

  .input-display {
    flex: 1;
    min-height: 36px;
    background: #fff;
    border: 1px solid #ddd;
    border-radius: 18px;
    padding: 6px 14px;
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
    color: var(--bubble-outgoing);
    font-weight: 300;
  }

  @keyframes blink {
    0%, 50% { opacity: 1; }
    51%, 100% { opacity: 0; }
  }

  .send-btn {
    width: 36px;
    height: 36px;
    border-radius: 50%;
    border: none;
    background: var(--bubble-outgoing);
    color: #fff;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    transition: opacity 0.2s;
  }

  .send-btn:disabled {
    opacity: 0.3;
    cursor: default;
  }

  .send-btn svg {
    width: 18px;
    height: 18px;
  }
</style>
