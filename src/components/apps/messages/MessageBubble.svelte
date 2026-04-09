<script lang="ts">
  import type { TimelineEvent } from '../../../lib/data/messages';
  import { formatMessageTimestamp, resolveContent } from '../../../lib/engine/clock.svelte';

  interface Props {
    message: TimelineEvent;
  }
  let { message }: Props = $props();

  let isMissedCall = $derived(message.type === 'missed-call');
  let isOutgoing = $derived(!!message.isOutgoing);
  let isHistory = $derived(!!message.isHistory);
  let timestamp = $derived(formatMessageTimestamp(message.offsetMinutes));
  let content = $derived(resolveContent(message.content));
</script>

{#if isMissedCall}
  <div class="missed-call">
    <span class="call-icon">&#128222;</span>
    <span>{content}</span>
    <span class="timestamp missed-call-time">{timestamp}</span>
  </div>
{:else}
  <div class="bubble-wrap" class:outgoing={isOutgoing}>
    <div class="bubble" class:incoming={!isOutgoing} class:outgoing={isOutgoing} class:history={isHistory} class:has-image={!!message.image}>
      {#if message.image}
        <img class="bubble-image" src={message.image} alt="" />
      {/if}
      {#if content}
        <p class="text">{content}</p>
      {/if}
      <span class="timestamp">{timestamp}</span>
    </div>
  </div>
{/if}

<style>
  .bubble-wrap {
    display: flex;
    justify-content: flex-start;
  }

  .bubble-wrap.outgoing {
    justify-content: flex-end;
  }

  .bubble {
    max-width: 78%;
    padding: 8px 14px;
    border-radius: 18px;
    word-wrap: break-word;
    animation: fadeIn 0.25s ease;
  }

  .bubble.history {
    animation: none;
  }

  .bubble.incoming {
    background: var(--bubble-incoming);
    color: var(--bubble-incoming-text);
    border-bottom-left-radius: 6px;
  }

  .bubble.outgoing {
    background: var(--bubble-outgoing);
    color: var(--bubble-outgoing-text);
    border-bottom-right-radius: 6px;
  }

  .bubble.has-image {
    padding: 4px;
    overflow: hidden;
  }

  .bubble.has-image .text {
    padding: 4px 10px 0;
  }

  .bubble.has-image .timestamp {
    padding: 0 10px;
  }

  .bubble-image {
    width: 100%;
    border-radius: 14px;
    display: block;
  }

  .text {
    font-size: 16px;
    line-height: 1.35;
    margin: 0;
    letter-spacing: -0.1px;
  }

  .timestamp {
    display: block;
    font-size: 11px;
    color: rgba(0, 0, 0, 0.35);
    margin-top: 2px;
    text-align: right;
  }

  .bubble.incoming .timestamp {
    color: rgba(0, 0, 0, 0.35);
  }

  .bubble.outgoing .timestamp {
    color: rgba(255, 255, 255, 0.6);
  }

  .missed-call-time {
    display: inline;
    margin-left: auto;
    color: var(--danger);
    opacity: 0.7;
  }

  .missed-call {
    align-self: center;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: var(--danger);
    padding: 6px 14px;
    background: rgba(255, 59, 48, 0.06);
    border-radius: 12px;
    font-weight: 500;
  }

  .call-icon {
    font-size: 14px;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(6px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>
