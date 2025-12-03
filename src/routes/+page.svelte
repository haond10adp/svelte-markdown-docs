<script lang="ts">
  let { data } = $props();

  // Derived state for performance optimization
  let totalLessons = $derived(
    data.contentStructure.reduce(
      (acc: number, section: any) => acc + section.items.length,
      0
    )
  );
</script>

<div class="home">
  <div class="container">
    <div class="hero">
      <h1>Documentation</h1>
      <p>
        Comprehensive documentation and guides. From the basics to advanced
        topics with clear, detailed explanations.
      </p>
    </div>

    <div class="toc-section">
      <h2>Table of contents</h2>
      <p class="toc-description">
        This documentation contains {totalLessons} pages organized into {data
          .contentStructure.length} sections.
      </p>

      <div class="parts">
        {#each data.contentStructure as section, sectionIndex (section.slug)}
          <div class="part">
            <div class="part-header">PART {sectionIndex + 1}</div>
            <h3 class="part-title">{section.title}</h3>
            <div class="part-items">
              {#each section.items as item, itemIndex (item.slug)}
                <div class="part-item-container">
                  <span class="item-number"
                    >{sectionIndex + 1}.{itemIndex + 1}</span
                  >
                  <a href="/{section.slug}/{item.slug}" class="part-item">
                    {item.title}
                  </a>
                </div>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </div>
  </div>
</div>

<style>
  .home {
    min-height: 100vh;
    padding: 80px 2rem 4rem;
    background: var(--sk-back-1);
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
  }

  .hero {
    text-align: center;
    margin-bottom: 4rem;
  }

  .hero h1 {
    margin-top: 1em;
    margin-bottom: 1rem;
    font-size: 2.5rem;
    font-weight: 700;
    color: var(--sk-text-1);
  }

  .hero p {
    font-size: 1.1rem;
    color: var(--sk-text-2);
    margin: 0 0 2rem 0;
    line-height: 1.6;
  }

  .toc-section {
    margin-top: 3rem;
  }

  .toc-section h2 {
    font-size: 2rem;
    font-weight: 700;
    color: var(--sk-text-1);
    margin: 0 0 1rem 0;
  }

  .toc-description {
    font-size: 1rem;
    color: var(--sk-text-2);
    margin: 0 0 2rem 0;
  }

  .parts {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
    gap: 2rem;
  }

  .part {
    background: var(--sk-back-2);
    border: 1px solid var(--sk-back-4);
    border-radius: 12px;
    padding: 1.5rem;
    transition: all 0.2s;
  }

  .part-header {
    font-size: 0.75rem;
    font-weight: 700;
    color: var(--sk-theme-1);
    letter-spacing: 0.05em;
    margin-bottom: 0.5rem;
  }

  .part-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: var(--sk-text-1);
    margin: 0 0 1rem 0;
  }

  .part-items {
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .part-item-container {
    display: flex;
    gap: 0.5rem;
    align-items: baseline;
    padding: 0.25rem 0;
  }

  .item-number {
    color: var(--sk-text-3);
    font-weight: 500;
    min-width: 2rem;
    flex-shrink: 0;
    font-size: 0.95rem;
  }

  .part-item {
    color: var(--color-theme-2);
    text-decoration: none;
    font-size: 0.95rem;
    transition: color 0.2s;
  }

  .part-item:hover {
    color: var(--sk-theme-1);
    text-decoration: underline;
  }

  /* Desktop-first responsive breakpoints */

  /* Large desktop (1400px and below) */
  @media (max-width: 1400px) {
    .container {
      max-width: 1100px;
    }

    .parts {
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.75rem;
    }
  }

  /* Medium desktop (1200px and below) */
  @media (max-width: 1200px) {
    .container {
      max-width: 900px;
    }

    .hero h1 {
      font-size: 2.25rem;
    }

    .hero p {
      font-size: 1.05rem;
    }

    .parts {
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.5rem;
    }

    .part {
      padding: 1.25rem;
    }
  }

  /* Tablet/Mobile (900px and below) */
  @media (max-width: 900px) {
    .home {
      padding: 80px 1rem 2rem;
    }

    .hero {
      margin-bottom: 2.5rem;
    }

    .hero h1 {
      font-size: 1.875rem;
      margin-top: 0.5em;
    }

    .hero p {
      font-size: 0.95rem;
    }

    .toc-section {
      margin-top: 2rem;
    }

    .toc-section h2 {
      font-size: 1.5rem;
    }

    .toc-description {
      font-size: 0.9375rem;
    }

    .parts {
      grid-template-columns: 1fr;
      gap: 1rem;
    }

    .part {
      padding: 1rem;
    }

    .part-header {
      font-size: 0.6875rem;
    }

    .part-title {
      font-size: 1.125rem;
    }

    .part-item,
    .item-number {
      font-size: 0.875rem;
    }
  }
</style>
