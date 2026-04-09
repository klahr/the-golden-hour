<script lang="ts">
  import type { TimelineEvent } from '../../../lib/data/messages';

  interface Props {
    message: TimelineEvent;
  }
  let { message }: Props = $props();

  let isMissedCall = $derived(message.type === 'missed-call');
  let isOutgoing = $derived(!!message.isOutgoing);
  let isHistory = $derived(!!message.isHistory);
</script>

{#if isMissedCall}
  <div class="missed-call">
    <span class="call-icon">&#128222;</span>
    <span>{message.content}</span>
  </div>
{:else}
  <div class="bubble" class:incoming={!isOutgoing} class:outgoing={isOutgoing} class:history={isHistory}>
    <p class="text">{message.content}</p>
  </div>
{/if}

<style>
  .bubble {
    max-width: 80%;
    padding: 8px 12px;
    border-radius: 18px;
    word-wrap: break-word;
    animation: fadeIn 0.3s ease;
  }

  .bubble.history {
    animation: none;
  }

  .bubble.incoming {
    background: var(--bubble-incoming);
    color: var(--bubble-incoming-text);
    align-self: flex-start;
    border-bottom-left-radius: 4px;
  }

  .bubble.outgoing {
    background: var(--bubble-outgoing);
    color: var(--bubble-outgoing-text);
    align-self: flex-end;
    border-bottom-right-radius: 4px;
  }

  .text {
    font-size: 15px;
    line-height: 1.4;
    margin: 0;
  }

  .missed-call {
    align-self: center;
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 13px;
    color: var(--danger);
    padding: 6px 14px;
    background: rgba(255, 59, 48, 0.08);
    border-radius: 12px;
  }

  .call-icon {
    font-size: 14px;
  }

  @keyframes fadeIn {
    from { opacity: 0; transform: translateY(8px); }
    to { opacity: 1; transform: translateY(0); }
  }
</style>
