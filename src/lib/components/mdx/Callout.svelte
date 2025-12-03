<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    type?: 'note' | 'tip' | 'important' | 'caution';
    emoji?: string;
    children: Snippet;
  }

  let { type = 'note', emoji, children }: Props = $props();

  const defaultEmojis = {
    note: '📝',
    tip: '💡',
    important: '⚡',
    caution: '⚠️',
  };

  const typeLabels = {
    note: 'Note',
    tip: 'Tip',
    important: 'Important',
    caution: 'Caution',
  };
</script>

<div class="callout callout-{type}">
  <div class="callout-header">
    <span class="callout-emoji">{emoji || defaultEmojis[type]}</span>
    <span class="callout-label">{typeLabels[type]}</span>
  </div>
  <div class="callout-content">
    {@render children()}
  </div>
</div>

<style>
  .callout {
    padding: var(--space-4);
    border-radius: var(--radius-lg);
    margin: var(--space-6) 0;
    border: 2px solid;
  }

  .callout-header {
    display: flex;
    align-items: center;
    gap: var(--space-2);
    margin-bottom: var(--space-3);
  }

  .callout-emoji {
    font-size: var(--font-size-xl);
  }

  .callout-label {
    font-weight: var(--font-weight-bold);
    font-size: var(--font-size-sm);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wide);
  }

  .callout-content {
    line-height: var(--line-height-relaxed);
  }

  .callout-note {
    background: #dbeafe;
    border-color: #3b82f6;
  }

  .callout-note .callout-label {
    color: #1e40af;
  }

  .callout-tip {
    background: #d1fae5;
    border-color: var(--color-success);
  }

  .callout-tip .callout-label {
    color: #065f46;
  }

  .callout-important {
    background: #fef3c7;
    border-color: var(--color-warning);
  }

  .callout-important .callout-label {
    color: #92400e;
  }

  .callout-caution {
    background: #fee2e2;
    border-color: var(--color-error);
  }

  .callout-caution .callout-label {
    color: #991b1b;
  }

  /* Mobile responsive */
  @media (max-width: 640px) {
    .callout {
      padding: var(--space-3);
      font-size: 0.9375rem;
    }

    .callout-header {
      gap: var(--space-2);
      margin-bottom: var(--space-2);
    }

    .callout-emoji {
      font-size: var(--font-size-lg);
    }

    .callout-label {
      font-size: 0.8125rem;
    }

    .callout-content {
      font-size: 0.875rem;
    }
  }

  @media (max-width: 480px) {
    .callout {
      padding: var(--space-3);
      border-width: 1.5px;
    }

    .callout-emoji {
      font-size: var(--font-size-base);
    }
  }
</style>
