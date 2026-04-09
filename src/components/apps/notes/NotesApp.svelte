<script lang="ts">
  import { notes } from '../../../lib/data/notes';
  import { resolveContent } from '../../../lib/engine/clock.svelte';

  let expandedId: string | null = $state(null);

  function toggle(id: string) {
    expandedId = expandedId === id ? null : id;
  }
</script>

<div class="notes-app">
  <div class="header">
    <h1>Anteckningar</h1>
    <p class="subtitle">{notes.length} anteckningar</p>
  </div>

  <div class="notes-list">
    {#each notes as note}
      <button class="note-card" class:expanded={expandedId === note.id} onclick={() => toggle(note.id)}>
        {#if note.pinned}
          <div class="pin-strip"></div>
        {/if}
        <div class="note-inner">
          <div class="note-top">
            <span class="note-title">{note.title}</span>
            <span class="note-time">{note.timestamp}</span>
          </div>
          {#if expandedId === note.id}
            <pre class="note-content">{resolveContent(note.content)}</pre>
          {:else}
            <p class="note-preview">{resolveContent(note.content).slice(0, 80)}...</p>
          {/if}
        </div>
      </button>
    {/each}
  </div>
</div>

<style>
  .notes-app {
    height: 100%;
    overflow-y: auto;
    background: #f2f2f7;
  }

  .header {
    padding: 12px 20px 14px;
    position: sticky;
    top: 0;
    background: #f2f2f7;
    z-index: 10;
  }

  h1 {
    font-size: 34px;
    font-weight: 700;
    color: #000;
    margin: 0;
    letter-spacing: -0.5px;
  }

  .subtitle {
    font-size: 13px;
    color: var(--text-secondary);
    margin: 2px 0 0;
  }

  .notes-list {
    padding: 0 16px 24px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  .note-card {
    background: #fff;
    border-radius: 12px;
    padding: 0;
    text-align: left;
    border: none;
    cursor: pointer;
    font-family: var(--font-system);
    width: 100%;
    overflow: hidden;
    box-shadow: 0 0.5px 1px rgba(0, 0, 0, 0.04), 0 1px 3px rgba(0, 0, 0, 0.04);
    transition: transform 0.12s ease;
    display: flex;
  }

  .note-card:active {
    transform: scale(0.98);
  }

  .pin-strip {
    width: 4px;
    background: linear-gradient(180deg, #ffd60a 0%, #f5c800 100%);
    flex-shrink: 0;
    border-radius: 12px 0 0 12px;
  }

  .note-inner {
    padding: 14px 16px;
    flex: 1;
    min-width: 0;
  }

  .note-top {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    margin-bottom: 6px;
    gap: 12px;
  }

  .note-title {
    font-size: 16px;
    font-weight: 600;
    color: #000;
    letter-spacing: -0.2px;
  }

  .note-time {
    font-size: 13px;
    color: var(--text-secondary);
    flex-shrink: 0;
  }

  .note-preview {
    font-size: 14px;
    color: var(--text-secondary);
    line-height: 1.4;
    margin: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .note-content {
    font-size: 14px;
    color: #1c1c1e;
    line-height: 1.6;
    margin: 0;
    white-space: pre-wrap;
    word-wrap: break-word;
    font-family: var(--font-system);
  }
</style>
