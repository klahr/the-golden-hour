<script lang="ts">
  import { galleryPhotos } from '../../../lib/data/gallery-meta';

  let selectedPhoto = $state<string | null>(null);
</script>

<div class="gallery">
  <div class="header">
    <h1>Galleri</h1>
  </div>

  <div class="grid">
    {#each galleryPhotos as photo}
      <button
        class="photo-card"
        class:selected={selectedPhoto === photo.id}
        onclick={() => selectedPhoto = selectedPhoto === photo.id ? null : photo.id}
      >
        <div class="photo-emoji">{photo.emoji}</div>
        {#if selectedPhoto === photo.id}
          <div class="photo-detail">
            <p class="description">{photo.description}</p>
            <p class="date">{photo.timestamp}</p>
          </div>
        {/if}
      </button>
    {/each}
  </div>
</div>

<style>
  .gallery {
    height: 100%;
    overflow-y: auto;
    background: var(--app-bg);
  }

  .header {
    padding: 12px 16px 8px;
    position: sticky;
    top: 0;
    background: var(--app-bg);
    z-index: 10;
  }

  h1 {
    font-size: 32px;
    font-weight: 700;
    color: #000;
    margin: 0;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
    padding: 8px 2px;
  }

  .photo-card {
    aspect-ratio: 1;
    background: var(--card-bg);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: none;
    cursor: pointer;
    font-family: var(--font-system);
    transition: all 0.2s;
    position: relative;
    overflow: hidden;
  }

  .photo-card.selected {
    grid-column: span 3;
    aspect-ratio: auto;
    padding: 20px;
    background: #000;
  }

  .photo-emoji {
    font-size: 40px;
  }

  .selected .photo-emoji {
    font-size: 64px;
    margin-bottom: 16px;
  }

  .photo-detail {
    text-align: center;
  }

  .description {
    font-size: 14px;
    color: #fff;
    margin: 0 0 4px;
  }

  .date {
    font-size: 12px;
    color: #888;
    margin: 0;
  }

  .photo-card:active:not(.selected) {
    transform: scale(0.95);
  }
</style>
