<script lang="ts">
  import { getState, navigateTo, markConversationRead } from '../../../lib/state/game-state.svelte';
  import { getConversationPreviews } from '../../../lib/data/messages';
  import { getContact } from '../../../lib/data/contacts';

  const state = getState();

  let previews = $derived(getConversationPreviews(state.unlockedMessages));

  function openConversation(conversationId: string) {
    markConversationRead(conversationId);
    navigateTo('conversation', conversationId);
  }
</script>

<div class="messages-list">
  <div class="header">
    <h1>Meddelanden</h1>
  </div>

  {#if previews.length === 0}
    <div class="empty">
      <p>Inga meddelanden</p>
    </div>
  {:else}
    <div class="conversations">
      {#each previews as preview}
        {@const contact = getContact(preview.conversationId)}
        {@const isUnread = !state.readConversations.includes(preview.conversationId)}
        <button
          class="conversation-row"
          class:unread={isUnread}
          onclick={() => openConversation(preview.conversationId)}
        >
          <div class="avatar">{contact.emoji}</div>
          <div class="content">
            <div class="top-row">
              <span class="name">{contact.name}</span>
              <span class="chevron">&#8250;</span>
            </div>
            <p class="preview-text">
              {preview.lastMessage.type === 'missed-call' ? '\ud83d\udcde ' : ''}
              {preview.lastMessage.content.slice(0, 60)}{preview.lastMessage.content.length > 60 ? '...' : ''}
            </p>
          </div>
          {#if isUnread}
            <div class="unread-dot"></div>
          {/if}
        </button>
      {/each}
    </div>
  {/if}
</div>

<style>
  .messages-list {
    height: 100%;
    overflow-y: auto;
    background: var(--app-bg);
  }

  .header {
    padding: 12px 16px 8px;
    background: var(--app-bg);
    position: sticky;
    top: 0;
    z-index: 10;
  }

  h1 {
    font-size: 32px;
    font-weight: 700;
    color: #000;
    margin: 0;
  }

  .empty {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: var(--text-secondary);
  }

  .conversations {
    padding: 0 0 20px;
  }

  .conversation-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 16px;
    background: var(--card-bg);
    border: none;
    width: 100%;
    cursor: pointer;
    font-family: var(--font-system);
    text-align: left;
    border-bottom: 1px solid var(--separator);
    transition: background 0.15s;
    position: relative;
  }

  .conversation-row:first-child {
    border-top: 1px solid var(--separator);
  }

  .conversation-row:active {
    background: #e5e5ea;
  }

  .conversation-row.unread {
    background: rgba(0, 122, 255, 0.04);
  }

  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #e5e5ea;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex-shrink: 0;
  }

  .content {
    flex: 1;
    min-width: 0;
  }

  .top-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2px;
  }

  .name {
    font-size: 16px;
    font-weight: 600;
    color: #000;
  }

  .unread .name {
    font-weight: 700;
  }

  .chevron {
    font-size: 18px;
    color: #c7c7cc;
    font-weight: 300;
  }

  .preview-text {
    font-size: 14px;
    color: #8e8e93;
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.3;
  }

  .unread .preview-text {
    color: #555;
  }

  .unread-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--bubble-outgoing);
    flex-shrink: 0;
  }
</style>
