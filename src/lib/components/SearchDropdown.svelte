<script lang="ts">
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';

  // Constants
  const SEARCH_DEBOUNCE_MS = 300; // Milliseconds to wait before searching
  const MAX_SEARCH_RESULTS = 10; // Maximum number of results to display

  interface Props {
    isOpen: boolean;
    onClose: () => void;
    initialQuery?: string;
  }

  let { isOpen, onClose, initialQuery = '' }: Props = $props();

  let searchQuery = $state(initialQuery);

  // Sync searchQuery with initialQuery prop
  $effect(() => {
    searchQuery = initialQuery;
  });
  let results = $state<any[]>([]);
  let loading = $state(false);
  let selectedIndex = $state(0);
  let pagefind: any = $state(null);
  let useFallbackSearch = $state(false);
  let contentStructure: any[] = $state([]);
  let inputRef: HTMLInputElement | null = $state(null);
  let dropdownRef: HTMLDivElement | null = $state(null);

  // Load Pagefind dynamically or fallback to basic search
  onMount(async () => {
    if (browser) {
      try {
        // Check if pagefind exists (only in production builds)
        const response = await fetch('/pagefind/pagefind.js', {
          method: 'HEAD',
        });
        if (!response.ok) {
          // Use fallback search in development
          useFallbackSearch = true;
          console.info('Using fallback search in development mode.');

          // Load content structure for fallback search
          try {
            const structureResponse = await fetch('/api/content-structure');
            contentStructure = await structureResponse.json();
          } catch (err) {
            console.error('Failed to load content structure:', err);
          }
          return;
        }

        // Dynamic import using Function constructor to avoid Vite analysis
        // @ts-ignore
        pagefind = await new Function(
          'return import("/pagefind/pagefind.js")'
        )();
        await pagefind.init();
      } catch (error) {
        // Use fallback search if Pagefind fails
        useFallbackSearch = true;
        console.info('Using fallback search in development mode.');

        // Load content structure for fallback search
        try {
          const structureResponse = await fetch('/api/content-structure');
          contentStructure = await structureResponse.json();
        } catch (err) {
          console.error('Failed to load content structure:', err);
        }
      }
    }
  });

  // Fallback search for development
  function fallbackSearch(query: string) {
    const lowerQuery = query.toLowerCase().trim();
    const matches: any[] = [];

    for (const section of contentStructure) {
      for (const item of section.items) {
        const titleMatch = item.title.toLowerCase().includes(lowerQuery);
        const sectionMatch = section.title.toLowerCase().includes(lowerQuery);

        if (titleMatch || sectionMatch) {
          matches.push({
            url: `/${section.slug}/${item.slug}`,
            meta: {
              title: item.title,
            },
            excerpt: `Part of ${section.title}`,
          });
        }
      }
    }

    return matches.slice(0, MAX_SEARCH_RESULTS);
  }

  // Perform search
  async function search(query: string) {
    if (!query.trim()) {
      results = [];
      return;
    }

    loading = true;
    try {
      if (useFallbackSearch) {
        // Use simple fallback search in development
        results = fallbackSearch(query);
        selectedIndex = 0;
      } else if (pagefind) {
        // Use Pagefind in production
        const searchResults = await pagefind.search(query);
        const loadedResults = await Promise.all(
          searchResults.results
            .slice(0, MAX_SEARCH_RESULTS)
            .map((r: any) => r.data())
        );
        results = loadedResults;
        selectedIndex = 0;
      } else {
        results = [];
      }
    } catch (error) {
      console.error('Search error:', error);
      results = [];
    } finally {
      loading = false;
    }
  }

  // Debounced search
  let searchTimeout: NodeJS.Timeout;
  function handleInput(e: Event) {
    clearTimeout(searchTimeout);
    searchTimeout = setTimeout(() => {
      search(searchQuery);
    }, SEARCH_DEBOUNCE_MS);
  }

  // Keyboard navigation
  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIndex = Math.min(selectedIndex + 1, results.length - 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIndex = Math.max(selectedIndex - 1, 0);
    } else if (e.key === 'Enter' && results[selectedIndex]) {
      e.preventDefault();
      navigateToResult(results[selectedIndex]);
    }
  }

  // Navigate to selected result
  function navigateToResult(result: any) {
    if (result?.url) {
      window.location.href = result.url;
      onClose();
    }
  }

  // Click outside to close
  function handleClickOutside(e: MouseEvent) {
    if (dropdownRef && !dropdownRef.contains(e.target as Node)) {
      onClose();
    }
  }

  // Focus input when opened
  $effect(() => {
    if (isOpen && inputRef) {
      inputRef.focus();
      if (initialQuery) {
        search(initialQuery);
      }
    }
  });

  // Global escape key handler
  function handleGlobalKeydown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.preventDefault();
      e.stopPropagation();
      onClose();
    }
  }

  // Add/remove click outside listener and escape key listener
  $effect(() => {
    if (browser && isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.addEventListener('keydown', handleGlobalKeydown, true); // Use capture phase
      return () => {
        document.removeEventListener('mousedown', handleClickOutside);
        document.removeEventListener('keydown', handleGlobalKeydown, true);
      };
    }
  });
</script>

{#if isOpen}
  <div class="search-dropdown" bind:this={dropdownRef}>
    <div class="search-input-wrapper">
      <svg
        class="search-icon"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2"
      >
        <circle cx="11" cy="11" r="8"></circle>
        <path d="m21 21-4.35-4.35"></path>
      </svg>
      <input
        bind:this={inputRef}
        bind:value={searchQuery}
        oninput={handleInput}
        onkeydown={handleKeydown}
        type="text"
        placeholder="Search documentation..."
        class="search-input"
      />
      <button class="close-button" onclick={onClose} aria-label="Close search">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <line x1="18" y1="6" x2="6" y2="18"></line>
          <line x1="6" y1="6" x2="18" y2="18"></line>
        </svg>
      </button>
    </div>

    <div class="search-results">
      {#if loading}
        <div class="search-message">Searching...</div>
      {:else if searchQuery && results.length === 0}
        <div class="search-message">No results found for "{searchQuery}"</div>
      {:else if results.length > 0}
        <div class="results-list">
          {#each results as result, index (result.url)}
            <button
              class="result-item"
              class:selected={index === selectedIndex}
              onclick={() => navigateToResult(result)}
            >
              <div class="result-title">
                {@html result.meta?.title || 'Untitled'}
              </div>
              {#if result.excerpt}
                <div class="result-excerpt">{@html result.excerpt}</div>
              {/if}
            </button>
          {/each}
        </div>
      {:else}
        <div class="search-message">
          Type to search documentation...
          {#if useFallbackSearch}
            <div class="dev-mode-badge">Dev Mode</div>
          {/if}
        </div>
      {/if}
    </div>

    <div class="search-footer">
      <kbd>↑↓</kbd> Navigate
      <kbd>Enter</kbd> Select
      <kbd>Esc</kbd> Close
      {#if useFallbackSearch}
        <span class="fallback-indicator">• Basic Search</span>
      {/if}
    </div>
  </div>
{/if}

<style>
  .search-dropdown {
    position: absolute;
    top: calc(100% + 0.5rem);
    left: 0;
    right: 0;
    background: var(--sk-back-1, #fff);
    border: 1px solid var(--sk-back-4, #e2e8f0);
    border-radius: 12px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    max-height: 500px;
    display: flex;
    flex-direction: column;
    overflow: hidden;
  }

  .search-input-wrapper {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    padding: 1rem;
    border-bottom: 1px solid var(--sk-back-4, #e2e8f0);
  }

  .search-icon {
    color: var(--sk-text-3, #94a3b8);
    flex-shrink: 0;
  }

  .search-input {
    flex: 1;
    border: none;
    background: transparent;
    font-size: 1rem;
    color: var(--sk-text-1, #1a202c);
    outline: none;
  }

  .search-input::placeholder {
    color: var(--sk-text-3, #94a3b8);
  }

  .close-button {
    padding: 0.25rem;
    border: none;
    background: transparent;
    color: var(--sk-text-3, #94a3b8);
    cursor: pointer;
    border-radius: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s;
  }

  .close-button:hover {
    background: var(--sk-back-2, #f8fafc);
    color: var(--sk-text-1, #1a202c);
  }

  .search-results {
    flex: 1;
    overflow-y: auto;
    min-height: 100px;
    max-height: 400px;
  }

  .search-message {
    padding: 2rem;
    text-align: center;
    color: var(--sk-text-3, #94a3b8);
  }

  .dev-mode-badge {
    display: inline-block;
    margin-top: 0.5rem;
    padding: 0.25rem 0.5rem;
    background: var(--sk-back-3, #f1f5f9);
    color: var(--sk-text-2, #4a5568);
    border-radius: 4px;
    font-size: 0.75rem;
    font-weight: 500;
  }

  .fallback-indicator {
    margin-left: auto;
    font-size: 0.7rem;
    opacity: 0.6;
  }

  .results-list {
    padding: 0.5rem;
  }

  .result-item {
    width: 100%;
    text-align: left;
    padding: 0.75rem 1rem;
    border: none;
    background: transparent;
    border-radius: 8px;
    cursor: pointer;
    transition: background 0.2s;
    display: block;
  }

  .result-item:hover,
  .result-item.selected {
    background: var(--sk-back-2, #f8fafc);
  }

  .result-title {
    font-weight: 600;
    color: var(--sk-text-1, #1a202c);
    margin-bottom: 0.25rem;
  }

  .result-excerpt {
    font-size: 0.875rem;
    color: var(--sk-text-2, #4a5568);
    line-height: 1.5;
  }

  .result-excerpt :global(mark) {
    background: rgba(255, 62, 0, 0.1);
    color: var(--sk-theme-1, #ff3e00);
    font-weight: 500;
    padding: 0 0.2em;
    border-radius: 2px;
  }

  .search-footer {
    display: flex;
    align-items: center;
    gap: 1rem;
    padding: 0.75rem 1rem;
    border-top: 1px solid var(--sk-back-4, #e2e8f0);
    font-size: 0.75rem;
    color: var(--sk-text-3, #94a3b8);
  }

  .search-footer kbd {
    padding: 0.25rem 0.5rem;
    background: var(--sk-back-2, #f8fafc);
    border: 1px solid var(--sk-back-4, #e2e8f0);
    border-radius: 4px;
    font-family: var(--font-mono);
    font-size: 0.75rem;
  }

  /* Scrollbar styling */
  .search-results::-webkit-scrollbar {
    width: 8px;
  }

  .search-results::-webkit-scrollbar-track {
    background: transparent;
  }

  .search-results::-webkit-scrollbar-thumb {
    background: var(--sk-back-4, #e2e8f0);
    border-radius: 4px;
  }

  .search-results::-webkit-scrollbar-thumb:hover {
    background: var(--sk-back-3, #cbd5e1);
  }

  /* Tablet/Mobile (900px and below) - Full screen search */
  @media (max-width: 900px) {
    .search-dropdown {
      position: fixed;
      top: 0;
      bottom: 0;
      left: 0;
      right: 0;
      max-height: 100vh;
      border-radius: 0;
      box-shadow: none;
      background: var(--sk-back-1);
      z-index: 10000; /* Above navbar */
    }

    .search-input-wrapper {
      padding: 1rem 0.75rem;
      background: var(--sk-back-1);
      position: sticky;
      top: 0;
      z-index: 1;
      box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
      gap: 0.5rem;
    }

    .search-input {
      font-size: 0.875rem;
    }

    .search-icon {
      width: 18px;
      height: 18px;
    }

    .close-button {
      padding: 0.25rem;
    }

    .search-results {
      max-height: calc(100vh - 80px);
      padding-bottom: 2rem;
    }

    .search-message {
      padding: 1.5rem;
      font-size: 0.875rem;
    }

    .result-item {
      padding: 0.5rem 0.75rem;
      border-radius: 6px;
    }

    .result-title {
      font-size: 0.875rem;
    }

    .result-excerpt {
      font-size: 0.75rem;
    }

    .search-footer {
      padding: 0.625rem 0.875rem;
      font-size: 0.6875rem;
    }

    .search-footer kbd {
      padding: 0.125rem 0.375rem;
      font-size: 0.6875rem;
    }

    .fallback-indicator {
      display: none;
    }
  }
</style>
