<script lang="ts">
  import { getState, navigateTo, markConversationRead } from '../../../lib/state/game-state.svelte';
  import { getConversationPreviews } from '../../../lib/data/messages';
  import { getContact } from '../../../lib/data/contacts';
  import { formatListTimestamp, resolveContent } from '../../../lib/engine/clock.svelte';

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
    <div class="search-bar">
      <span class="search-icon">&#128269;</span>
      <span class="search-placeholder">Sok</span>
    </div>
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
          {#if isUnread}
            <div class="unread-dot"></div>
          {/if}
          <div class="avatar">
            {#if contact.photo}
              <img src={contact.photo} alt={contact.name} />
            {:else}
              {contact.emoji}
            {/if}
          </div>
          <div class="content">
            <div class="top-row">
              <span class="name">{contact.name}</span>
              <span class="time-chevron">
                <span class="time">{formatListTimestamp(preview.lastMessage.offsetMinutes)}</span>
                <span class="chevron">&#8250;</span>
              </span>
            </div>
            <p class="preview-text">
              {preview.lastMessage.type === 'missed-call' ? '\ud83d\udcde ' : ''}
              {resolveContent(preview.lastMessage.content).slice(0, 60)}{preview.lastMessage.content.length > 60 ? '...' : ''}
            </p>
          </div>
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
    padding: 12px 20px 10px;
    background: #f2f2f7;
    position: sticky;
    top: 0;
    z-index: 10;
  }

  h1 {
    font-size: 34px;
    font-weight: 700;
    color: #000;
    margin: 0 0 10px;
    letter-spacing: -0.5px;
  }

  .search-bar {
    background: rgba(118, 118, 128, 0.12);
    border-radius: 10px;
    padding: 8px 10px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .search-icon {
    font-size: 14px;
    opacity: 0.5;
  }

  .search-placeholder {
    font-size: 16px;
    color: #8e8e93;
  }

  .empty {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 200px;
    color: var(--text-secondary);
    font-size: 15px;
  }

  .conversations {
    padding: 0 0 20px;
  }

  .conversation-row {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 12px 20px 12px 16px;
    background: var(--card-bg);
    border: none;
    width: 100%;
    cursor: pointer;
    font-family: var(--font-system);
    text-align: left;
    border-bottom: 1px solid var(--separator);
    transition: background 0.1s ease;
    position: relative;
  }

  .conversation-row:first-child {
    border-top: 1px solid var(--separator);
  }

  .conversation-row:active {
    background: #d1d1d6;
  }

  .avatar {
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #e8e8ed;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    flex-shrink: 0;
    overflow: hidden;
  }

  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .content {
    flex: 1;
    min-width: 0;
  }

  .top-row {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 3px;
  }

  .name {
    font-size: 17px;
    font-weight: 400;
    color: #000;
  }

  .unread .name {
    font-weight: 600;
  }

  .time-chevron {
    display: flex;
    align-items: center;
    gap: 4px;
    flex-shrink: 0;
  }

  .time {
    font-size: 15px;
    color: var(--text-secondary);
    font-weight: 400;
  }

  .chevron {
    font-size: 20px;
    color: #c7c7cc;
    font-weight: 300;
  }

  .preview-text {
    font-size: 15px;
    color: var(--text-secondary);
    margin: 0;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    line-height: 1.3;
  }

  .unread .preview-text {
    color: #3c3c43;
  }

  .unread-dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
    background: var(--accent);
    flex-shrink: 0;
  }
</style>
