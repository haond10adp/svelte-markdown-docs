<script lang="ts">
  import { page } from '$app/stores';
  import { getContentStructure } from '$lib/content.js';
  import { onMount, untrack } from 'svelte';

  interface NavigationItem {
    title: string;
    href: string;
  }

  let previousPage = $state<NavigationItem | null>(null);
  let nextPage = $state<NavigationItem | null>(null);
  let allPages = $state<NavigationItem[]>([]);

  // Load the content structure once
  onMount(async () => {
    try {
      const structure = await getContentStructure();

      // Flatten all content items into a single array for navigation
      const pages: NavigationItem[] = [];
      structure.forEach((section) => {
        section.items.forEach((item) => {
          pages.push({
            title: item.title,
            href: `/${item.sectionSlug}/${item.slug}`,
          });
        });
      });
      allPages = pages;
    } catch (error) {
      console.error('Failed to load page navigation:', error);
    }
  });

  // Reactive effect to update navigation when page changes
  $effect(() => {
    if (allPages.length > 0) {
      const currentPath = $page.url.pathname;

      // Find current page index
      const currentIndex = allPages.findIndex((p) => p.href === currentPath);

      if (currentIndex !== -1) {
        previousPage = currentIndex > 0 ? allPages[currentIndex - 1] : null;
        nextPage =
          currentIndex < allPages.length - 1
            ? allPages[currentIndex + 1]
            : null;
      } else {
        previousPage = null;
        nextPage = null;
      }
    }
  });
</script>

{#if previousPage || nextPage}
  <nav class="page-controls" aria-label="Page navigation">
    <div class="controls-container">
      {#if previousPage}
        <a href={previousPage.href} class="control-link prev-link">
          <svg class="control-icon" viewBox="0 0 16 16" width="16" height="16">
            <path
              d="M7.78 12.53a.75.75 0 0 1-1.06 0L2.47 8.28a.75.75 0 0 1 0-1.06L6.72 2.97a.75.75 0 1 1 1.06 1.06L4.56 7.25h9.69a.75.75 0 0 1 0 1.5H4.56l3.22 3.22a.75.75 0 0 1 0 1.06Z"
            />
          </svg>
          <div class="control-content">
            <div class="control-label">Previous</div>
            <div class="control-title">{previousPage.title}</div>
          </div>
        </a>
      {/if}

      {#if nextPage}
        <a href={nextPage.href} class="control-link next-link">
          <div class="control-content">
            <div class="control-label">Next</div>
            <div class="control-title">{nextPage.title}</div>
          </div>
          <svg class="control-icon" viewBox="0 0 16 16" width="16" height="16">
            <path
              d="M8.22 2.97a.75.75 0 0 1 1.06 0l4.25 4.25a.75.75 0 0 1 0 1.06l-4.25 4.25a.75.75 0 0 1-1.06-1.06l3.22-3.22H1.75a.75.75 0 0 1 0-1.5h9.69L8.22 4.03a.75.75 0 0 1 0-1.06Z"
            />
          </svg>
        </a>
      {/if}
    </div>
  </nav>
{/if}

<style>
  .page-controls {
    margin-top: var(--space-12);
    padding-top: var(--space-8);
    border-top: var(--border-width-thin) solid var(--color-border-default);
  }

  .controls-container {
    display: flex;
    justify-content: space-between;
    gap: var(--space-4);
  }

  .control-link {
    display: flex;
    align-items: center;
    gap: var(--space-3);
    padding: var(--space-4);
    background: var(--color-bg-subtle);
    border: var(--border-width-thin) solid var(--color-border-default);
    border-radius: var(--radius-lg);
    color: var(--color-text-primary);
    text-decoration: none;
    transition: var(--transition-all);
    flex: 1;
    max-width: 300px;
  }

  .control-link:hover {
    background: var(--color-bg-muted);
    border-color: var(--color-border-strong);
    transform: translateY(-1px);
    box-shadow: var(--shadow-md);
  }

  .prev-link {
    justify-content: flex-start;
  }

  .next-link {
    justify-content: flex-end;
    margin-left: auto;
  }

  .control-content {
    text-align: left;
  }

  .next-link .control-content {
    text-align: right;
  }

  .control-label {
    font-size: var(--font-size-xs);
    font-weight: var(--font-weight-medium);
    color: var(--color-text-secondary);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wide);
    margin-bottom: var(--space-1);
  }

  .control-title {
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    line-height: var(--line-height-tight);
  }

  .control-icon {
    fill: currentColor;
    flex-shrink: 0;
    color: var(--color-text-tertiary);
  }

  .control-link:hover .control-icon {
    color: var(--color-text-secondary);
  }

  /* Tablet/Mobile (900px and below) */
  @media (max-width: 900px) {
    .page-controls {
      margin-top: var(--space-10);
      padding-top: var(--space-6);
    }

    .controls-container {
      flex-direction: column;
      gap: var(--space-3);
    }

    .control-link {
      max-width: none;
      padding: var(--space-3);
      gap: var(--space-2);
    }

    .control-label {
      font-size: 0.625rem;
      margin-bottom: 0.25rem;
    }

    .control-title {
      font-size: 0.8125rem;
    }

    .control-icon {
      width: 16px;
      height: 16px;
    }

    .next-link {
      margin-left: 0;
    }
  }
</style>
