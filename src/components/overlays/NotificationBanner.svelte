<script lang="ts">
  import { getContact } from '../../lib/data/contacts';
  import type { TimelineEvent } from '../../lib/data/messages';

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
    <div class="banner-icon">{contact.emoji}</div>
    <div class="banner-content">
      <div class="banner-title">{event.notificationTitle || contact.name}</div>
      <div class="banner-body">{event.notificationBody || event.content.slice(0, 80)}</div>
    </div>
    <div class="banner-time">nu</div>
  </button>
{/if}

<style>
  .banner {
    position: fixed;
    top: 50px;
    left: 8px;
    right: 8px;
    background: rgba(30, 30, 30, 0.95);
    backdrop-filter: blur(20px);
    border-radius: 14px;
    padding: 12px 14px;
    display: flex;
    align-items: flex-start;
    gap: 10px;
    z-index: 10000;
    animation: slideDown 0.3s ease-out;
    cursor: pointer;
    border: none;
    text-align: left;
    font-family: var(--font-system);
    color: #fff;
    box-shadow: 0 4px 20px rgba(0, 0, 0, 0.4);
  }

  .banner:not(.visible) {
    animation: slideUp 0.3s ease-in forwards;
  }

  .banner-icon {
    font-size: 24px;
    flex-shrink: 0;
    width: 36px;
    height: 36px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .banner-content {
    flex: 1;
    min-width: 0;
  }

  .banner-title {
    font-size: 14px;
    font-weight: 600;
    margin-bottom: 2px;
  }

  .banner-body {
    font-size: 13px;
    color: #ccc;
    line-height: 1.3;
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    overflow: hidden;
  }

  .banner-time {
    font-size: 12px;
    color: #888;
    flex-shrink: 0;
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
