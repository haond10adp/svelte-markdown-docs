<script lang="ts">
  interface Props {
    initial?: number;
    step?: number;
  }

  let { initial = 0, step = 1 }: Props = $props();
  let count = $state(initial);

  // Sync count with initial prop
  $effect(() => {
    count = initial;
  });
</script>

<div class="demo-counter">
  <button onclick={() => (count -= step)} aria-label="Decrease">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  </button>
  <span class="count">{count}</span>
  <button onclick={() => (count += step)} aria-label="Increase">
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <line x1="12" y1="5" x2="12" y2="19"></line>
      <line x1="5" y1="12" x2="19" y2="12"></line>
    </svg>
  </button>
  <button class="reset" onclick={() => (count = initial)} aria-label="Reset"
    >Reset</button
  >
</div>

<style>
  .demo-counter {
    display: flex;
    gap: 1rem;
    align-items: center;
    padding: var(--space-6);
    background: var(--sk-back-2);
    border: 1px solid var(--sk-back-4);
    border-radius: var(--radius-lg);
    justify-content: center;
    margin: var(--space-4) 0;
  }

  button {
    padding: var(--space-3) var(--space-4);
    background: var(--color-primary);
    color: white;
    border: none;
    border-radius: var(--radius-md);
    cursor: pointer;
    font-weight: var(--font-weight-semibold);
    transition: var(--transition-all);
    display: flex;
    align-items: center;
    justify-content: center;
  }

  button:hover {
    background: var(--color-primary-hover);
    transform: translateY(-1px);
  }

  button.reset {
    background: var(--color-text-tertiary);
    font-size: var(--font-size-sm);
  }

  button.reset:hover {
    background: var(--color-text-secondary);
  }

  .count {
    font-size: var(--font-size-3xl);
    font-weight: var(--font-weight-bold);
    min-width: 4rem;
    text-align: center;
    color: var(--color-primary);
  }

  /* Mobile responsive */
  @media (max-width: 640px) {
    .demo-counter {
      gap: 0.75rem;
      padding: var(--space-4);
      flex-wrap: wrap;
    }

    button {
      padding: var(--space-2) var(--space-3);
      min-width: 44px; /* Touch target size */
      min-height: 44px;
    }

    button.reset {
      flex: 1 1 100%;
      margin-top: 0.25rem;
    }

    .count {
      font-size: var(--font-size-2xl);
      min-width: 3rem;
    }
  }

  @media (max-width: 480px) {
    .demo-counter {
      gap: 0.5rem;
      padding: var(--space-3);
    }

    .count {
      font-size: var(--font-size-xl);
      min-width: 2.5rem;
    }
  }
</style>
