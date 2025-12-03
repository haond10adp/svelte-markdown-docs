<script lang="ts">
  import { page } from '$app/stores';
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import type { ContentSection } from '$lib/content';
  import SearchDropdown from './SearchDropdown.svelte';

  interface Props {
    firstPageUrl?: string;
    contentStructure?: ContentSection[];
  }

  let {
    firstPageUrl = '/fundamentals/introduction-to-english',
    contentStructure = [],
  }: Props = $props();
  let scrolled = $state(false);
  let isSearchOpen = $state(false);
  let theme = $state<'light' | 'dark' | 'auto'>('auto');

  // Get all section slugs for active state checking
  let sectionSlugs = $derived(
    contentStructure.map((section) => `/${section.slug}`)
  );

  // Check if current path is in any documentation section
  let isInDocs = $derived(
    sectionSlugs.some((slug) => $page.url.pathname.startsWith(slug))
  );

  // Handle keyboard shortcut (Ctrl+K or Cmd+K and Escape)
  function handleKeydown(e: KeyboardEvent) {
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
      e.preventDefault();
      isSearchOpen = !isSearchOpen;
    } else if (e.key === 'Escape' && isSearchOpen) {
      e.preventDefault();
      isSearchOpen = false;
    }
  }

  // Apply theme to document
  function applyTheme(newTheme: 'light' | 'dark' | 'auto') {
    if (newTheme === 'auto') {
      document.documentElement.removeAttribute('data-theme');
    } else {
      document.documentElement.setAttribute('data-theme', newTheme);
    }
  }

  // Toggle through theme options
  function toggleTheme() {
    const themes: Array<'light' | 'dark' | 'auto'> = ['light', 'dark', 'auto'];
    const currentIndex = themes.indexOf(theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    theme = nextTheme;
    localStorage.setItem('theme', nextTheme);
    applyTheme(nextTheme);
  }

  // Initialize theme from localStorage
  onMount(() => {
    if (browser) {
      const storedTheme = localStorage.getItem('theme') as
        | 'light'
        | 'dark'
        | 'auto'
        | null;
      if (storedTheme) {
        theme = storedTheme;
        applyTheme(storedTheme);
      }
    }
  });

  // Handle scroll effect for navbar shadow
  $effect(() => {
    if (!browser) return;

    const onScroll = () => {
      scrolled = window.scrollY > 0;
    };

    window.addEventListener('scroll', onScroll);
    onScroll(); // Initial call

    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  });

  // Handle keyboard shortcuts
  $effect(() => {
    if (!browser) return;

    document.addEventListener('keydown', handleKeydown);

    return () => {
      document.removeEventListener('keydown', handleKeydown);
    };
  });

  function closeSearch() {
    isSearchOpen = false;
  }
</script>

<nav class="nav" class:scrolled>
  <div class="nav-content">
    <div class="nav-left">
      <a href="/" class="nav-logo">
        <span class="nav-logo-text">English Docs</span>
      </a>
    </div>

    <div class="nav-middle">
      <div class="search-trigger-wrapper">
        <button
          class="search-trigger"
          onclick={() => (isSearchOpen = true)}
          aria-label="Search documentation"
        >
          <svg
            class="search-icon"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="11" cy="11" r="8"></circle>
            <path d="m21 21-4.35-4.35"></path>
          </svg>
          <span class="search-hint">
            <kbd
              >{browser && navigator.platform.includes('Mac')
                ? '⌘'
                : 'Ctrl'}</kbd
            >
            <kbd>K</kbd>
          </span>
        </button>

        <SearchDropdown isOpen={isSearchOpen} onClose={closeSearch} />
      </div>
    </div>

    <div class="nav-right">
      <button
        class="search-icon-button"
        onclick={() => (isSearchOpen = true)}
        aria-label="Search"
      >
        <svg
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
      </button>
      <div class="nav-links">
        <a href={firstPageUrl} class="nav-link" class:active={isInDocs}>
          Docs
        </a>
      </div>

      <button
        class="theme-toggle"
        onclick={toggleTheme}
        aria-label="Toggle theme"
        title={theme === 'auto'
          ? 'Theme: Auto'
          : theme === 'dark'
            ? 'Theme: Dark'
            : 'Theme: Light'}
      >
        {#if theme === 'light'}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="12" cy="12" r="5"></circle>
            <line x1="12" y1="1" x2="12" y2="3"></line>
            <line x1="12" y1="21" x2="12" y2="23"></line>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
            <line x1="1" y1="12" x2="3" y2="12"></line>
            <line x1="21" y1="12" x2="23" y2="12"></line>
            <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
            <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
          </svg>
        {:else if theme === 'dark'}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
          </svg>
        {:else}
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
          >
            <circle cx="12" cy="12" r="10"></circle>
            <path d="M12 2v10l4.5 4.5"></path>
          </svg>
        {/if}
      </button>

      <a
        href="https://github.com/your-username/english-docs"
        class="nav-github"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="View source on GitHub"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
          <path
            d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"
          />
        </svg>
      </a>
    </div>
  </div>
</nav>

<style>
  .nav {
    height: 60px;
    border-bottom: 1px solid var(--sk-back-4);
    background: var(--sk-back-1, #fff);
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 9999;
    box-shadow: 0 2px 8px rgba(0, 0, 0, 0.07);
    transition: box-shadow 0.2s;
  }

  .nav-content {
    height: 100%;
    display: grid;
    grid-template-columns: minmax(auto, 200px) 1fr minmax(auto, 300px);
    gap: 3rem;
    margin: 0 auto;
    align-items: center;
    max-width: 1800px;
    width: 100%;
  }

  .nav-left {
    align-items: center;
    justify-content: flex-start;
  }

  .nav-middle {
    display: flex;
    align-items: center;
    justify-content: center;
    flex: 1;
    min-width: 0;
    gap: 0.75rem;
  }

  .nav-logo {
    display: flex;
    align-items: center;
    text-decoration: none;
    color: var(--sk-text-1);
    font-weight: 600;
    font-size: 1.2rem;
    white-space: nowrap;
  }

  .nav-logo-text {
    color: var(--sk-theme-1);
  }

  .nav-right {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 1.5rem;
  }

  .nav-links {
    display: flex;
    align-items: center;
    gap: 2rem;
    white-space: nowrap;
  }

  .search-trigger-wrapper {
    position: relative;
    width: 100%;
    min-width: 300px;
    max-width: 500px;
  }

  .search-trigger {
    display: flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.5rem 1rem;
    background: var(--sk-back-2);
    border: 1px solid var(--sk-back-4);
    border-radius: 6px;
    color: var(--sk-text-2);
    cursor: pointer;
    transition: all 0.2s;
    font-size: 0.875rem;
    width: 100%;
  }

  .search-trigger:hover {
    border-color: var(--sk-theme-1);
    color: var(--sk-text-1);
  }

  .search-hint {
    display: flex;
    align-items: center;
    gap: 0.25rem;
    margin-left: auto;
  }

  .search-hint kbd {
    padding: 0.125rem 0.375rem;
    background: var(--sk-back-1);
    border: 1px solid var(--sk-back-4);
    border-radius: 3px;
    font-size: 0.75rem;
    font-family: var(--font-mono);
  }

  .nav-link {
    text-decoration: none;
    color: var(--sk-text-2);
    font-weight: 500;
    padding: 0.5rem 0;
    position: relative;
    transition: color 0.2s;
  }

  .nav-link:hover {
    color: var(--sk-text-1);
  }

  .nav-link.active {
    color: var(--sk-theme-1);
  }

  .nav-link.active::after {
    content: '';
    position: absolute;
    bottom: -1px;
    left: 0;
    right: 0;
    height: 2px;
    background: var(--sk-theme-1);
  }

  .nav-github {
    color: var(--sk-text-2);
    transition: color 0.2s;
    padding: 0.5rem;
    border-radius: 4px;
  }

  .nav-github:hover {
    color: var(--sk-text-1);
    background: var(--sk-back-2);
  }

  .theme-toggle {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem;
    background: transparent;
    border: none;
    color: var(--sk-text-2);
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.2s;
  }

  .theme-toggle:hover {
    color: var(--sk-text-1);
    background: var(--sk-back-2);
  }

  .search-icon-button {
    display: none;
    align-items: center;
    justify-content: center;
    padding: 0.5rem;
    background: transparent;
    border: none;
    color: var(--sk-text-2);
    cursor: pointer;
    border-radius: 4px;
    transition: all 0.2s;
  }

  .search-icon-button:hover {
    color: var(--sk-text-1);
    background: var(--sk-back-2);
  }

  /* Desktop-first responsive breakpoints */

  /* Large desktop (1400px and below) */
  @media (max-width: 1400px) {
    .nav-content {
      gap: 2rem;
    }

    .search-trigger-wrapper {
      min-width: 350px;
      max-width: 600px;
    }
  }

  /* Medium desktop (1200px and below) */
  @media (max-width: 1200px) {
    .nav-content {
      gap: 1.5rem;
      padding: 0 1.5rem;
    }

    .search-trigger-wrapper {
      min-width: 300px;
      max-width: 500px;
    }

    .nav-links {
      gap: 1.5rem;
    }
  }

  /* Tablet landscape (900px and below) */
  @media (max-width: 900px) {
    .nav-content {
      padding: 0 1rem;
      gap: 1rem;
      grid-template-columns: auto 1fr auto;
    }

    .search-trigger-wrapper {
      min-width: 250px;
      max-width: 400px;
    }

    .nav-links {
      gap: 1rem;
    }

    .nav-link {
      font-size: 0.9rem;
    }
  }

  /* Tablet/Mobile (900px and below) - Show search icon and hamburger menu */
  @media (max-width: 900px) {
    .nav {
      height: 60px;
      box-shadow: none;
      border-bottom: 1px solid #e5e7eb;
    }

    .nav-content {
      grid-template-columns: auto 1fr auto;
      gap: 0.75rem;
      padding: 0 1rem;
    }

    .nav-left {
      order: 1;
    }

    .nav-middle {
      display: none;
    }

    .nav-right {
      order: 2;
      gap: 0.75rem;
    }

    .search-icon-button {
      display: flex;
    }

    .nav-links {
      display: flex;
    }

    .nav-github {
      display: none;
    }
  }
</style>
