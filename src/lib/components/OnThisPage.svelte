<script lang="ts">
  import { onMount } from 'svelte';
  import { page } from '$app/stores';
  import { slugify } from '$lib/slugify.js';

  interface Heading {
    id: string;
    text: string;
    level: number;
  }

  // Constants
  const DOM_UPDATE_DELAY = 100; // milliseconds to wait for DOM updates

  let headings = $state<Heading[]>([]);
  let activeId = $state<string>('');
  let observer: IntersectionObserver | null = null;

  function extractHeadings() {
    // Disconnect previous observer
    if (observer) {
      observer.disconnect();
      observer = null;
    }

    // Extract headings only from the main content area
    const mainContent = document.querySelector('.docs-content');
    if (!mainContent) return;

    const headingElements = mainContent.querySelectorAll('h2, h3, h4, h5, h6');

    headings = Array.from(headingElements)
      .map((heading) => {
        const text = heading.textContent || '';
        return {
          id: heading.id || slugify(text),
          text,
          level: parseInt(heading.tagName.charAt(1)),
        };
      })
      .filter((h) => h.id);

    // Ensure headings have IDs using the same slugify function
    headingElements.forEach((heading, index) => {
      if (!heading.id && heading.textContent) {
        const id = slugify(heading.textContent);
        heading.id = id;
        if (headings[index]) {
          headings[index].id = id;
        }
      }
    });

    // Track active heading on scroll
    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeId = entry.target.id;
          }
        });
      },
      { rootMargin: '-100px 0px -80% 0px' }
    );

    headingElements.forEach((heading) => {
      if (heading.id && observer) {
        observer.observe(heading);
      }
    });
  }

  // Reactive effect to update headings when page changes or on mount
  $effect(() => {
    // Re-run when page pathname changes
    const pathname = $page.url.pathname;

    // Small delay to ensure DOM is updated after navigation
    const timer = setTimeout(() => {
      extractHeadings();
    }, DOM_UPDATE_DELAY);

    return () => {
      clearTimeout(timer);
      // Cleanup observer on unmount
      if (observer) {
        observer.disconnect();
      }
    };
  });

  function scrollToHeading(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
</script>

{#if headings.length > 0}
  <nav class="on-this-page" aria-label="Table of contents">
    <h3 class="title">On this page</h3>
    <ul class="toc-list">
      {#each headings as heading}
        <li class="toc-item" class:active={activeId === heading.id}>
          <button
            class="toc-link level-{heading.level}"
            onclick={() => scrollToHeading(heading.id)}
            aria-current={activeId === heading.id ? 'location' : undefined}
          >
            {heading.text}
          </button>
        </li>
      {/each}
    </ul>
  </nav>
{/if}

<style>
  .on-this-page {
    padding: 1rem;
    display: flex;
    flex-direction: column;
    max-height: calc(100vh - 120px);
    overflow: hidden;
  }

  .title {
    margin: 0 0 1rem 0;
    font-size: var(--font-size-sm);
    font-weight: var(--font-weight-semibold);
    color: var(--color-text-primary);
    text-transform: uppercase;
    letter-spacing: var(--letter-spacing-wide);
    flex-shrink: 0;
  }

  .toc-list {
    list-style: none;
    margin: 0;
    padding: 0;
    overflow-y: auto;
    overflow-x: hidden;
    padding-right: 0.5rem;
  }

  /* Custom scrollbar styling */
  .toc-list::-webkit-scrollbar {
    width: 6px;
  }

  .toc-list::-webkit-scrollbar-track {
    background: transparent;
  }

  .toc-list::-webkit-scrollbar-thumb {
    background: var(--color-text-tertiary, #ccc);
    border-radius: 3px;
  }

  .toc-list::-webkit-scrollbar-thumb:hover {
    background: var(--color-text-secondary, #999);
  }

  /* Firefox scrollbar */
  .toc-list {
    scrollbar-width: thin;
    scrollbar-color: var(--color-text-tertiary, #ccc) transparent;
  }

  .toc-item {
    margin-bottom: var(--space-1);
  }

  .toc-link {
    display: block;
    width: 100%;
    text-align: left;
    background: none;
    border: none;
    padding: var(--space-1) 0;
    font-size: var(--font-size-sm);
    color: var(--color-text-secondary);
    text-decoration: none;
    cursor: pointer;
    transition: var(--transition-colors);
    line-height: var(--line-height-normal);
  }

  .toc-link:hover {
    color: var(--color-text-primary);
  }

  .toc-link.level-2 {
    font-weight: 600;
    padding-left: 0;
  }

  .toc-link.level-3 {
    padding-left: var(--space-4);
  }

  .toc-link.level-4 {
    padding-left: var(--space-8);
    font-size: var(--font-size-xs);
  }

  .toc-link.level-5,
  .toc-link.level-6 {
    padding-left: var(--space-12);
    font-size: var(--font-size-xs);
  }

  .toc-item.active .toc-link {
    color: var(--color-primary);
    font-weight: var(--font-weight-medium);
  }

  .toc-item.active .toc-link::before {
    content: '';
    position: absolute;
    left: -0.5rem;
    top: 50%;
    transform: translateY(-50%);
    width: var(--border-width-medium);
    height: 1rem;
    background: var(--color-primary);
    border-radius: var(--radius-sm);
  }

  .toc-item {
    position: relative;
  }
</style>
