<script lang="ts">
  import { page } from '$app/stores';
  import { browser } from '$app/environment';
  import { getContentStructure, getContentItemURL } from '$lib/content.js';
  import { onMount } from 'svelte';

  // Use the dynamic content structure from our utility
  let navigation = $state<
    Array<{
      title: string;
      items: Array<{ title: string; href: string }>;
    }>
  >([]);
  let loading = $state(true);
  let error = $state<string | null>(null);
  let mobileMenuOpen = $state(false);

  onMount(async () => {
    try {
      const contentStructure = await getContentStructure();
      navigation = contentStructure.map((section) => ({
        title: section.title,
        items: section.items.map((item) => ({
          title: item.title,
          href: getContentItemURL(item),
        })),
      }));
    } catch (err) {
      error = 'Failed to load navigation';
      console.error('Navigation loading error:', err);
    } finally {
      loading = false;
    }
  });

  function toggleMobileMenu() {
    mobileMenuOpen = !mobileMenuOpen;
  }

  function closeMobileMenu() {
    mobileMenuOpen = false;
  }

  // Close mobile menu when route changes
  $effect(() => {
    if (browser) {
      $page.url.pathname;
      mobileMenuOpen = false;
    }
  });

  // Close mobile menu on escape key
  $effect(() => {
    if (!browser || !mobileMenuOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        mobileMenuOpen = false;
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  });
</script>

<!-- Mobile menu button (visible only on mobile) -->
<button
  class="mobile-menu-button"
  onclick={toggleMobileMenu}
  aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
  aria-expanded={mobileMenuOpen}
>
  {#if mobileMenuOpen}
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  {:else}
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
    >
      <line x1="3" y1="12" x2="21" y2="12"></line>
      <line x1="3" y1="6" x2="21" y2="6"></line>
      <line x1="3" y1="18" x2="21" y2="18"></line>
    </svg>
  {/if}
  <span class="menu-label">Menu</span>
</button>

<!-- Mobile menu overlay -->
{#if mobileMenuOpen}
  <button
    class="mobile-overlay"
    onclick={closeMobileMenu}
    onkeydown={(e) => e.key === 'Enter' && closeMobileMenu()}
    aria-label="Close navigation menu"
    tabindex="-1"
  ></button>
{/if}

<aside class="sidebar" class:mobile-open={mobileMenuOpen}>
  <div class="sidebar-content">
    <nav class="sidebar-nav" aria-label="Documentation navigation">
      {#if loading}
        <div class="loading-state">
          <div class="loading-skeleton">
            {#each Array(2) as _}
              <div class="skeleton-section">
                <div class="skeleton-title"></div>
                <div class="skeleton-items">
                  {#each Array(3) as _}
                    <div class="skeleton-item"></div>
                  {/each}
                </div>
              </div>
            {/each}
          </div>
        </div>
      {:else if error}
        <div class="error-state">
          <p class="error-message">{error}</p>
          <button class="retry-button" onclick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      {:else}
        {#each navigation as section}
          <div class="nav-section">
            <h3 class="section-title">{section.title}</h3>
            <ul class="section-items">
              {#each section.items as item}
                <li>
                  <a
                    href={item.href}
                    class="nav-item"
                    class:active={$page.url.pathname === item.href}
                  >
                    {item.title}
                  </a>
                </li>
              {/each}
            </ul>
          </div>
        {/each}
      {/if}
    </nav>
  </div>
</aside>

<style>
  .sidebar {
    background: var(--sk-back-1);
    margin-right: 2em;
    padding: 2rem 0;
    display: flex;
  }

  .sidebar-content {
    padding: 0 2rem;
    width: 100%;
    overflow-wrap: break-word;
    word-wrap: break-word;
  }

  .sidebar-nav {
    display: flex;
    flex-direction: column;
    gap: 2rem;
  }

  .nav-section {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .section-title {
    font-size: 0.875rem;
    font-weight: 600;
    color: var(--sk-text-1);
    margin: 0;
    text-transform: uppercase;
    letter-spacing: 0.05em;
  }

  .section-items {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.25rem;
  }

  .nav-item {
    display: block;
    padding: 0.5rem 0.75rem;
    color: var(--sk-text-2);
    text-decoration: none;
    font-size: 0.9rem;
    border-radius: 4px;
    transition: all 0.2s;
    position: relative;
    word-wrap: break-word;
    overflow-wrap: break-word;
    hyphens: auto;
    line-height: 1.5;
  }

  .nav-item:hover {
    color: var(--sk-text-1);
    background: var(--sk-back-2);
  }

  .nav-item.active {
    color: var(--sk-theme-1);
    background: var(--sk-theme-2);
    font-weight: 500;
  }

  .nav-item.active::before {
    content: '';
    position: absolute;
    left: 0;
    top: 0;
    bottom: 0;
    width: 3px;
    background: var(--sk-theme-1);
    border-radius: 0 2px 2px 0;
  }

  /* Loading states */
  .loading-state {
    padding: 1rem;
  }

  .skeleton-section {
    margin-bottom: 2rem;
  }

  .skeleton-title {
    height: 20px;
    background: var(--sk-back-3);
    border-radius: 4px;
    margin-bottom: 1rem;
    animation: pulse 2s infinite;
  }

  .skeleton-items {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .skeleton-item {
    height: 16px;
    background: var(--sk-back-3);
    border-radius: 4px;
    animation: pulse 2s infinite;
  }

  .skeleton-item:nth-child(1) {
    width: 80%;
  }
  .skeleton-item:nth-child(2) {
    width: 90%;
  }
  .skeleton-item:nth-child(3) {
    width: 75%;
  }

  @keyframes pulse {
    0%,
    100% {
      opacity: 1;
    }
    50% {
      opacity: 0.5;
    }
  }

  /* Error states */
  .error-state {
    padding: 1rem;
    text-align: center;
  }

  .error-message {
    color: var(--sk-text-2);
    margin-bottom: 1rem;
    font-size: 0.875rem;
  }

  .retry-button {
    background: var(--sk-theme-1);
    color: white;
    border: none;
    padding: 0.5rem 1rem;
    border-radius: 4px;
    cursor: pointer;
    font-size: 0.875rem;
    transition: background-color 0.2s;
  }

  .retry-button:hover {
    background: var(--sk-theme-2);
  }

  /* Mobile menu button - hidden on desktop */
  .mobile-menu-button {
    display: none;
    position: fixed;
    bottom: 1.5rem;
    right: 1.5rem;
    z-index: 1000;
    align-items: center;
    gap: 0.5rem;
    padding: 0.875rem 1.25rem;
    background: var(--sk-theme-1);
    color: white;
    border: none;
    border-radius: 50px;
    font-weight: 600;
    font-size: 0.9375rem;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
    cursor: pointer;
    transition: all 0.2s;
  }

  .mobile-menu-button:hover {
    background: var(--sk-theme-2);
    box-shadow: 0 6px 16px rgba(0, 0, 0, 0.2);
    transform: translateY(-2px);
  }

  .mobile-menu-button:active {
    transform: translateY(0);
  }

  .menu-label {
    font-weight: 600;
  }

  /* Mobile overlay */
  .mobile-overlay {
    display: none;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: rgba(0, 0, 0, 0.5);
    z-index: 999;
    backdrop-filter: blur(2px);
    border: none;
    padding: 0;
    cursor: pointer;
  }

  /* Desktop-first responsive breakpoints */

  /* Tablet/Mobile (900px and below) - Show mobile menu button */
  @media (max-width: 900px) {
    .mobile-menu-button {
      display: flex;
      bottom: 1rem;
      right: 1rem;
      padding: 0.75rem 1rem;
      font-size: 0.875rem;
    }

    .mobile-overlay {
      display: block;
    }

    .sidebar {
      position: fixed;
      top: 60px;
      left: 0;
      bottom: 0;
      width: 280px;
      height: calc(100vh - 60px);
      background: var(--sk-back-1);
      border-right: 1px solid var(--sk-back-4);
      z-index: 1000;
      transform: translateX(-100%);
      transition: transform 0.3s ease-in-out;
      box-shadow: none;
    }

    .sidebar.mobile-open {
      transform: translateX(0);
      box-shadow: 4px 0 12px rgba(0, 0, 0, 0.1);
    }

    .sidebar-content {
      padding: 1.5rem 1rem;
      height: 100%;
      overflow-y: auto;
    }
  }
</style>
