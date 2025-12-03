<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    type?: 'info' | 'warning' | 'success' | 'error';
    title?: string;
    children: Snippet;
  }

  let { type = 'info', title, children }: Props = $props();

  const icons = {
    info: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="16" x2="12" y2="12"></line>
      <line x1="12" y1="8" x2="12.01" y2="8"></line>
    </svg>`,
    success: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>`,
    warning: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path>
      <line x1="12" y1="9" x2="12" y2="13"></line>
      <line x1="12" y1="17" x2="12.01" y2="17"></line>
    </svg>`,
    error: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="15" y1="9" x2="9" y2="15"></line>
      <line x1="9" y1="9" x2="15" y2="15"></line>
    </svg>`,
  };
</script>

<div class="alert alert-{type}">
  <div class="alert-icon">
    {@html icons[type]}
  </div>
  <div class="alert-content">
    {#if title}
      <div class="alert-title">{title}</div>
    {/if}
    <div class="alert-message">
      {@render children()}
    </div>
  </div>
</div>

<style>
  .alert {
    display: flex;
    gap: var(--space-3);
    padding: var(--space-4);
    border-radius: var(--radius-md);
    margin: var(--space-6) 0;
    border-left: 4px solid;
    background: var(--sk-back-2);
  }

  .alert-icon {
    flex-shrink: 0;
    display: flex;
    align-items: flex-start;
    padding-top: 0.125rem;
  }

  .alert-content {
    flex: 1;
  }

  .alert-title {
    font-weight: var(--font-weight-semibold);
    margin-bottom: var(--space-2);
  }

  .alert-message {
    line-height: var(--line-height-relaxed);
  }

  .alert-info {
    border-color: #3b82f6;
  }

  .alert-info .alert-icon {
    color: #3b82f6;
  }

  .alert-success {
    border-color: var(--color-success);
  }

  .alert-success .alert-icon {
    color: var(--color-success);
  }

  .alert-warning {
    border-color: var(--color-warning);
  }

  .alert-warning .alert-icon {
    color: var(--color-warning);
  }

  .alert-error {
    border-color: var(--color-error);
  }

  .alert-error .alert-icon {
    color: var(--color-error);
  }

  /* Mobile responsive */
  @media (max-width: 640px) {
    .alert {
      gap: var(--space-2);
      padding: var(--space-3);
      font-size: 0.9375rem;
    }

    .alert-icon :global(svg) {
      width: 18px;
      height: 18px;
    }

    .alert-title {
      font-size: 0.9375rem;
    }

    .alert-message {
      font-size: 0.875rem;
    }
  }

  @media (max-width: 480px) {
    .alert {
      gap: var(--space-2);
      padding: var(--space-2) var(--space-3);
      border-left-width: 3px;
    }

    .alert-icon :global(svg) {
      width: 16px;
      height: 16px;
    }
  }
</style>
