<script lang="ts">
  import type { PageData } from './$types.js';
  import MarkdownRenderer from '$lib/components/MarkdownRenderer.svelte';

  let { data }: { data: PageData } = $props();
</script>

<svelte:head>
  <title>{data.metadata?.title || data.contentItem.title} - Documentation</title
  >
  <meta
    name="description"
    content={data.metadata?.description ||
      `${data.contentItem.title} - documentation and guides`}
  />

  <!-- Open Graph / Social Media -->
  <meta property="og:type" content="article" />
  <meta
    property="og:title"
    content="{data.metadata?.title || data.contentItem.title} - Documentation"
  />
  <meta
    property="og:description"
    content={data.metadata?.description ||
      `${data.contentItem.title} - documentation and guides`}
  />

  <!-- Twitter Card -->
  <meta name="twitter:card" content="summary" />
  <meta
    name="twitter:title"
    content="{data.metadata?.title || data.contentItem.title} - Documentation"
  />
  <meta
    name="twitter:description"
    content={data.metadata?.description ||
      `${data.contentItem.title} - documentation and guides`}
  />
</svelte:head>

<article class="docs-article" data-pagefind-body>
  <MarkdownRenderer
    html={data.content}
    components={data.components}
    sections={data.sections}
  />
</article>

<style>
  .docs-article {
    max-width: none;
    font-family: var(--font-family-content);
  }

  :global(.docs-article h1) {
    font-size: 2.5rem;
    font-weight: 700;
    font-family: var(--font-family-heading);
    color: var(--sk-text-1);
    margin: 0 0 2rem 0;
    line-height: 1.2;
  }

  :global(.docs-article h2) {
    scroll-margin-top: calc(
      var(--nav-height, 60px) + var(--sidebar-top-spacing, 3em) + 1rem
    );
  }

  :global(.docs-article h3) {
    font-size: 1.5rem;
    font-weight: 600;
    font-family: var(--font-family-heading);
    color: var(--sk-text-1);
    margin: 2.5rem 0 1rem 0;
    line-height: 1.4;
    scroll-margin-top: calc(
      var(--nav-height, 60px) + var(--sidebar-top-spacing, 3em) + 1rem
    );
  }

  :global(.docs-article h4) {
    font-size: 1.25rem;
    font-weight: 600;
    font-family: var(--font-family-heading);
    color: var(--sk-text-1);
    margin: 2rem 0 0.75rem 0;
    line-height: 1.4;
    scroll-margin-top: calc(
      var(--nav-height, 60px) + var(--sidebar-top-spacing, 3em) + 1rem
    );
  }

  :global(.docs-article p) {
    margin: 1rem 0;
    line-height: var(--line-height-relaxed);
    color: var(--sk-text-2);
  }

  :global(.docs-article a) {
    color: var(--sk-theme-1);
    text-decoration: none;
  }

  :global(.docs-article a:hover) {
    text-decoration: underline;
  }

  :global(.docs-article ul, .docs-article ol) {
    margin: 1rem 0;
    padding-left: 2rem;
    line-height: var(--line-height-relaxed);
    color: var(--sk-text-2);
  }

  :global(.docs-article li) {
    margin: 0.5rem 0;
  }

  :global(.docs-article code) {
    background-color: var(--sk-back-3);
    padding: 0.125rem 0.375rem;
    border-radius: 0.25rem;
    font-family: var(--font-family-mono);
    font-size: 0.875em;
  }

  :global(.docs-article pre) {
    background-color: var(--sk-back-3);
    padding: 1rem;
    border-radius: 0.5rem;
    overflow-x: auto;
    margin: 1.5rem 0;
  }

  :global(.docs-article pre code) {
    background-color: transparent;
    padding: 0;
  }

  :global(.docs-article blockquote) {
    border-left: 4px solid var(--sk-theme-1);
    padding-left: 1rem;
    margin: 1.5rem 0;
    color: var(--sk-text-2);
    font-style: italic;
  }

  :global(.docs-article table) {
    width: 100%;
    border-collapse: collapse;
    margin: 1.5rem 0;
  }

  :global(.docs-article th, .docs-article td) {
    border: 1px solid var(--sk-back-4);
    padding: 0.75rem;
    text-align: left;
  }

  :global(.docs-article th) {
    background-color: var(--sk-back-2);
    font-weight: 600;
  }

  :global(.docs-article img) {
    max-width: 100%;
    height: auto;
    border-radius: 0.5rem;
    margin: 1.5rem 0;
  }
</style>
