<script lang="ts">
  import { notes } from '../../../lib/data/notes';

  let expandedId: string | null = $state(null);

  function toggle(id: string) {
    expandedId = expandedId === id ? null : id;
  }
</script>

<div class="notes-app">
  <div class="header">
    <h1>Anteckningar</h1>
  </div>

  <div class="notes-list">
    {#each notes as note}
      <button class="note-card" class:pinned={note.pinned} onclick={() => toggle(note.id)}>
        <div class="note-header">
          <div class="note-title-row">
            {#if note.pinned}
              <span class="pin">&#128204;</span>
            {/if}
            <span class="note-title">{note.title}</span>
          </div>
          <span class="note-time">{note.timestamp}</span>
        </div>
        {#if expandedId === note.id}
          <pre class="note-content">{note.content}</pre>
        {:else}
          <p class="note-preview">{note.content.slice(0, 60)}...</p>
        {/if}
      </button>
    {/each}
  </div>
</div>

<style>
  .notes-app {
    height: 100%;
    overflow-y: auto;
    background: var(--app-bg);
  }

  .header {
    padding: 8px 20px 10px;
    position: sticky;
    top: 0;
    background: var(--app-bg);
    z-index: 10;
  }

  h1 {
    font-size: 34px;
    font-weight: 700;
    color: #000;
    margin: 0;
    letter-spacing: -0.5px;
  }

  .notes-list {
    padding: 0 16px 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .note-card {
    background: var(--card-bg);
    border-radius: 12px;
    padding: 14px;
    text-align: left;
    border: none;
    cursor: pointer;
    font-family: var(--font-system);
    width: 100%;
    transition: transform 0.15s;
  }

  .note-card:active {
    transform: scale(0.98);
  }

  .note-card.pinned {
    border-left: 3px solid #007aff;
  }

  .note-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 6px;
  }

  .note-title-row {
    display: flex;
    align-items: center;
    gap: 4px;
  }

  .pin {
    font-size: 14px;
  }

  .note-title {
    font-size: 16px;
    font-weight: 600;
    color: #000;
  }

  .note-time {
    font-size: 12px;
    color: var(--text-secondary);
    flex-shrink: 0;
  }

  .note-preview {
    font-size: 13px;
    color: var(--text-secondary);
    line-height: 1.4;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .note-content {
    font-size: 14px;
    color: #000;
    line-height: 1.5;
    margin: 0;
    white-space: pre-wrap;
    word-wrap: break-word;
    font-family: var(--font-system);
  }
</style>
