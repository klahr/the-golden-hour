<script lang="ts">
  import { getContact } from '../../lib/data/contacts';
  import type { TimelineEvent } from '../../lib/data/messages';
  import { resolveContent } from '../../lib/engine/clock.svelte';

  interface Props {
    event: TimelineEvent | null;
    ondismiss: () => void;
    ontap: (event: TimelineEvent) => void;
  }
  let { event, ondismiss, ontap }: Props = $props();

  let visible = $state(false);

  $effect(() => {
    if (event) {
      visible = true;
      const timer = setTimeout(() => {
        visible = false;
        setTimeout(ondismiss, 300);
      }, 5000);
      return () => clearTimeout(timer);
    } else {
      visible = false;
    }
  });

  function handleTap() {
    if (event) {
      visible = false;
      ontap(event);
    }
  }
</script>

{#if event && visible}
  {@const contact = getContact(event.contactId)}
  <button class="banner" class:visible onclick={handleTap}>
    <div class="banner-icon">
      {#if contact.photo}
        <img src={contact.photo} alt={contact.name} />
      {:else}
        {contact.emoji}
      {/if}
    </div>
    <div class="banner-content">
      <div class="banner-header">
        <span class="banner-title">{event.notificationTitle || contact.name}</span>
        <span class="banner-time">nu</span>
      </div>
      <div class="banner-body">{resolveContent(event.notificationBody || event.content).slice(0, 100)}</div>
    </div>
  </button>
{/if}

<style>
  .banner {
    position: fixed;
    top: 8px;
    left: 8px;
    right: 8px;
    background: rgba(40, 40, 40, 0.85);
    backdrop-filter: blur(40px) saturate(180%);
    -webkit-backdrop-filter: blur(40px) saturate(180%);
    border-radius: 16px;
    padding: 14px;
    display: flex;
    align-items: flex-start;
    gap: 12px;
    z-index: 10000;
    animation: slideDown 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    cursor: pointer;
    border: 0.5px solid rgba(255, 255, 255, 0.08);
    text-align: left;
    font-family: var(--font-system);
    color: #fff;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
  }

  .banner:not(.visible) {
    animation: slideUp 0.3s ease-in forwards;
  }

  .banner-icon {
    font-size: 22px;
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.12);
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: hidden;
  }

  .banner-icon img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .banner-content {
    flex: 1;
    min-width: 0;
  }

  .banner-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2px;
  }

  .banner-title {
    font-size: 15px;
    font-weight: 600;
  }

  .banner-time {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.4);
    flex-shrink: 0;
  }

  .banner-body {
    font-size: 15px;
    color: rgba(255, 255, 255, 0.7);
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  @keyframes slideDown {
    from { transform: translateY(-100%); opacity: 0; }
    to { transform: translateY(0); opacity: 1; }
  }

  @keyframes slideUp {
    from { transform: translateY(0); opacity: 1; }
    to { transform: translateY(-100%); opacity: 0; }
  }
</style>
