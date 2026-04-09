<script lang="ts">
  import { galleryPhotos } from '../../../lib/data/gallery-meta';

  let selectedId = $state<string | null>(null);

  function select(id: string) {
    selectedId = selectedId === id ? null : id;
  }
</script>

{#if selectedId}
  {@const photo = galleryPhotos.find(p => p.id === selectedId)!}
  <button class="fullscreen" onclick={() => selectedId = null}>
    {#if photo.photo}
      <img src={photo.photo} alt="" />
    {:else}
      <span class="full-emoji">{photo.emoji}</span>
    {/if}
  </button>
{:else}
  <div class="gallery">
    <div class="grid">
      {#each galleryPhotos as photo}
        <button class="cell" onclick={() => select(photo.id)}>
          {#if photo.photo}
            <img src={photo.photo} alt="" />
          {:else}
            <span class="emoji">{photo.emoji}</span>
          {/if}
        </button>
      {/each}
    </div>
  </div>
{/if}

<style>
  .gallery {
    height: 100%;
    overflow-y: auto;
    background: #000;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 2px;
  }

  .cell {
    aspect-ratio: 1;
    background: #1c1c1e;
    border: none;
    cursor: pointer;
    padding: 0;
    position: relative;
    overflow: hidden;
  }

  .cell:active {
    opacity: 0.7;
  }

  .cell img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }

  .emoji {
    font-size: 36px;
  }

  .cell {
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .fullscreen {
    width: 100%;
    height: 100%;
    background: #000;
    border: none;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0;
  }

  .fullscreen img {
    max-width: 100%;
    max-height: 100%;
    object-fit: contain;
  }

  .full-emoji {
    font-size: 80px;
  }
</style>
