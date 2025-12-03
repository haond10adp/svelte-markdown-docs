<script lang="ts">
  import { page } from '$app/stores';
  import { slugify } from '$lib/slugify.js';

  interface Heading {
    id: string;
    text: string;
    level: number;
  }

  // Constants
  const DOM_UPDATE_DELAY = 100;

  let headings = $state<Heading[]>([]);
  let activeId = $state<string>('');
  let isOpen = $state(false);
  let observer: IntersectionObserver | null = null;

  function extractHeadings() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }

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

    headingElements.forEach((heading, index) => {
      if (!heading.id && heading.textContent) {
        const id = slugify(heading.textContent);
        heading.id = id;
        if (headings[index]) {
          headings[index].id = id;
        }
      }
    });

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            activeId = entry.target.id;
          }
        });
      },
      { rootMargin: '-150px 0px -80% 0px' }
    );

    headingElements.forEach((heading) => {
      if (heading.id && observer) {
        observer.observe(heading);
      }
    });
  }

  $effect(() => {
    const pathname = $page.url.pathname;

    const timer = setTimeout(() => {
      extractHeadings();
    }, DOM_UPDATE_DELAY);

    return () => {
      clearTimeout(timer);
      if (observer) {
        observer.disconnect();
      }
    };
  });

  function scrollToHeading(id: string) {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      isOpen = false;
    }
  }

  function handleClickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.mobile-toc')) {
      isOpen = false;
    }
  }

  $effect(() => {
    if (isOpen) {
      document.addEventListener('click', handleClickOutside);
      return () => {
        document.removeEventListener('click', handleClickOutside);
      };
    }
  });

  let activeHeading = $derived(
    headings.find((h) => h.id === activeId) || headings[0]
  );
</script>

<div class="mobile-toc">
  <div class="mobile-toc-bar">
    <button
      class="toc-trigger"
      onclick={() => (isOpen = !isOpen)}
      aria-label="Table of contents"
      aria-expanded={isOpen}
    >
      <span class="toc-label">On this page</span>
      <svg
        class="chevron-right"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <polyline points="9 18 15 12 9 6"></polyline>
      </svg>
    </button>

    <div class="toc-current-heading">
      {activeHeading?.text || 'Overview'}
    </div>
  </div>

  {#if isOpen && headings.length > 0}
    <div class="toc-dropdown">
      <ul class="toc-list">
        {#each headings as heading}
          <li class="toc-item">
            <button
              class="toc-link level-{heading.level}"
              class:active={activeId === heading.id}
              onclick={() => scrollToHeading(heading.id)}
            >
              {heading.text}
            </button>
          </li>
        {/each}
      </ul>
    </div>
  {/if}
</div>

<style>
  .mobile-toc {
    position: relative;
    width: 100%;
  }

  .mobile-toc-bar {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    width: 100%;
  }

  .toc-trigger {
    display: flex;
    align-items: center;
    flex-shrink: 0;
    padding: 0.375rem 0.625rem;
    background: transparent;
    border: 1px solid var(--sk-back-4);
    border-radius: 6px;
    color: var(--sk-text-1);
    cursor: pointer;
    transition: all 0.2s;
    font-size: 0.8125rem;
    gap: 0.375rem;
  }

  .toc-trigger:hover {
    border-color: var(--sk-theme-1);
    background: var(--sk-back-2);
  }

  .toc-label {
    font-size: 0.8125rem;
    color: var(--sk-text-2);
    font-weight: 500;
    white-space: nowrap;
  }

  .chevron-right {
    flex-shrink: 0;
    color: var(--sk-text-2);
  }

  .toc-current-heading {
    flex: 1;
    text-align: left;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 0.9375rem;
    color: var(--sk-text-1);
    font-weight: 500;
    line-height: 1.4;
  }

  .toc-dropdown {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    background: var(--sk-back-1);
    border: 1px solid var(--sk-back-4);
    border-radius: 6px;
    box-shadow:
      0 10px 15px -3px rgba(0, 0, 0, 0.1),
      0 4px 6px -2px rgba(0, 0, 0, 0.05);
    max-height: 70vh;
    overflow-y: auto;
    z-index: 10000;
  }

  .toc-list {
    list-style: none;
    margin: 0;
    padding: 0.5rem;
  }

  .toc-item {
    margin: 0;
  }

  .toc-link {
    display: block;
    width: 100%;
    text-align: left;
    background: none;
    border: none;
    padding: 0.625rem 0.75rem;
    font-size: 0.875rem;
    color: var(--sk-text-2);
    cursor: pointer;
    transition: all 0.2s;
    border-radius: 4px;
    line-height: 1.4;
  }

  .toc-link:hover {
    background: var(--sk-back-2);
    color: var(--sk-text-1);
  }

  .toc-link.active {
    background: var(--sk-back-3);
    color: var(--sk-theme-1);
    font-weight: 500;
  }

  .toc-link.level-2 {
    padding-left: 0.75rem;
  }

  .toc-link.level-3 {
    padding-left: 1.5rem;
    font-size: 0.8125rem;
  }

  .toc-link.level-4 {
    padding-left: 2.25rem;
    font-size: 0.8125rem;
  }

  .toc-link.level-5,
  .toc-link.level-6 {
    padding-left: 3rem;
    font-size: 0.75rem;
  }
</style>
