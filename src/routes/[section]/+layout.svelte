<script lang="ts">
  import SideBar from '$lib/components/SideBar.svelte';
  import OnThisPage from '$lib/components/OnThisPage.svelte';
  import PageControls from '$lib/components/PageControls.svelte';
  import MobileTOC from '$lib/components/MobileTOC.svelte';
</script>

<div class="mobile-toc-container">
  <MobileTOC />
</div>

<div class="docs">
  <SideBar />

  <main class="docs-main">
    <div class="docs-content">
      <slot />
      <PageControls />
    </div>
  </main>

  <aside class="on-this-page">
    <OnThisPage />
  </aside>
</div>

<style>
  .mobile-toc-container {
    display: none;
  }

  .docs {
    flex: 1;
    display: grid;
    grid-template-columns: 280px minmax(0, 900px) 1fr;
    grid-template-areas: 'sidebar main on-this-page';
    gap: 4rem;
    margin: 0 auto;
    width: 100%;
    max-width: 1800px;
    position: relative;
    min-height: 100vh;
    padding: 0 2rem;
  }

  :global(.sidebar) {
    grid-area: sidebar;
    border-right: 1px solid var(--sk-back-4);
    height: calc(100vh - 60px - 3rem);
    position: fixed;
    top: calc(60px + 3rem);
    overflow-y: auto;
    width: 280px;
  }

  .docs-main {
    margin-top: calc(60px + 3rem);
    grid-area: main;
    display: flex;
    flex-direction: column;
    padding-bottom: 4rem;
    min-width: 0;
  }

  .docs-content {
    flex: 1;
    width: 100%;
    max-width: 100%;
    overflow-wrap: break-word;
  }

  :global(.on-this-page) {
    grid-area: on-this-page;
    overflow: visible;
    height: auto;
    max-height: calc(100vh - 60px - 3rem);
    position: sticky;
    top: calc(60px + 3rem);
  }

  @media (max-width: 1400px) {
    .docs {
      grid-template-columns: 260px minmax(0, 1fr) 240px;
      gap: 3rem;
      padding: 0 1.5rem;
    }

    :global(.sidebar) {
      width: 260px;
    }
  }

  @media (max-width: 1200px) {
    .docs {
      grid-template-columns: 240px minmax(0, 1fr);
      grid-template-areas: 'sidebar main';
      gap: 2rem;
    }

    :global(.sidebar) {
      width: 240px;
    }

    :global(.on-this-page) {
      display: none;
    }

    .docs-main {
      padding-bottom: 3rem;
    }
  }

  @media (max-width: 900px) {
    .mobile-toc-container {
      display: block;
      position: fixed;
      top: 60px;
      left: 0;
      right: 0;
      background: var(--sk-back-1);
      border-bottom: 1px solid #e5e7eb;
      padding: 0.75rem 1rem;
      z-index: 9998;
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
    }

    .docs {
      grid-template-columns: 1fr;
      grid-template-areas: 'main';
      gap: 0;
      padding: 0 1rem;
    }

    :global(.sidebar) {
      display: none;
    }

    .docs-main {
      margin-top: calc(60px + 50px + 1.5rem);
      padding-bottom: 2rem;
    }
  }

  @media (max-width: 600px) {
    .docs {
      padding: 0 0.75rem;
    }

    .docs-main {
      margin-top: calc(60px + 50px + 1rem);
    }
  }
</style>
