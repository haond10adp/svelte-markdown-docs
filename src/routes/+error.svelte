<script lang="ts">
  import { page } from '$app/stores';

  // Derive error message from page store
  let errorMessage = $derived($page.error?.message || 'Something went wrong');
  let statusCode = $derived($page.status || 500);
</script>

<svelte:head>
  <title>Error {statusCode} - English Docs</title>
</svelte:head>

<div class="error-page">
  <div class="error-container">
    <div class="error-icon">
      <svg
        width="80"
        height="80"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="1.5"
      >
        <circle cx="12" cy="12" r="10"></circle>
        <line x1="12" y1="8" x2="12" y2="12"></line>
        <line x1="12" y1="16" x2="12.01" y2="16"></line>
      </svg>
    </div>

    <h1 class="error-code">{statusCode}</h1>
    <h2 class="error-title">
      {#if statusCode === 404}
        Page Not Found
      {:else if statusCode === 500}
        Internal Server Error
      {:else}
        Something Went Wrong
      {/if}
    </h2>

    <p class="error-message">{errorMessage}</p>

    <div class="error-actions">
      <a href="/" class="btn btn-primary">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
          <polyline points="9 22 9 12 15 12 15 22"></polyline>
        </svg>
        Go Home
      </a>

      <button onclick={() => window.history.back()} class="btn btn-secondary">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <line x1="19" y1="12" x2="5" y2="12"></line>
          <polyline points="12 19 5 12 12 5"></polyline>
        </svg>
        Go Back
      </button>
    </div>

    {#if statusCode === 404}
      <div class="helpful-links">
        <h3>Perhaps you were looking for:</h3>
        <ul>
          <li>
            <a href="/fundamentals/introduction-to-english">Getting Started</a>
          </li>
          <li><a href="/">Documentation Home</a></li>
          <li><a href="/grammar-basics/parts-of-speech">Grammar Basics</a></li>
        </ul>
      </div>
    {/if}
  </div>
</div>

<style>
  .error-page {
    min-height: 100vh;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--sk-back-1);
    padding: 2rem;
  }

  .error-container {
    max-width: 600px;
    text-align: center;
  }

  .error-icon {
    color: var(--sk-theme-1);
    margin-bottom: 2rem;
    opacity: 0.8;
  }

  .error-code {
    font-size: 6rem;
    font-weight: 800;
    color: var(--sk-text-1);
    margin: 0 0 1rem 0;
    line-height: 1;
    letter-spacing: -0.02em;
  }

  .error-title {
    font-size: 2rem;
    font-weight: 600;
    color: var(--sk-text-1);
    margin: 0 0 1rem 0;
  }

  .error-message {
    font-size: 1.125rem;
    color: var(--sk-text-2);
    margin: 0 0 3rem 0;
    line-height: 1.6;
  }

  .error-actions {
    display: flex;
    gap: 1rem;
    justify-content: center;
    flex-wrap: wrap;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    gap: 0.5rem;
    padding: 0.75rem 1.5rem;
    border-radius: 6px;
    font-weight: 500;
    text-decoration: none;
    transition: all 0.2s;
    cursor: pointer;
    font-size: 1rem;
    border: none;
  }

  .btn-primary {
    background: var(--sk-theme-1);
    color: white;
  }

  .btn-primary:hover {
    background: var(--sk-theme-2);
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
  }

  .btn-secondary {
    background: var(--sk-back-2);
    color: var(--sk-text-1);
    border: 1px solid var(--sk-back-4);
  }

  .btn-secondary:hover {
    background: var(--sk-back-3);
    border-color: var(--sk-back-4);
  }

  .helpful-links {
    margin-top: 3rem;
    padding-top: 2rem;
    border-top: 1px solid var(--sk-back-4);
  }

  .helpful-links h3 {
    font-size: 1rem;
    font-weight: 600;
    color: var(--sk-text-1);
    margin: 0 0 1rem 0;
  }

  .helpful-links ul {
    list-style: none;
    margin: 0;
    padding: 0;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .helpful-links a {
    color: var(--sk-theme-1);
    text-decoration: none;
    font-weight: 500;
    transition: color 0.2s;
  }

  .helpful-links a:hover {
    color: var(--sk-theme-2);
    text-decoration: underline;
  }

  @media (max-width: 640px) {
    .error-code {
      font-size: 4rem;
    }

    .error-title {
      font-size: 1.5rem;
    }

    .error-message {
      font-size: 1rem;
    }

    .error-actions {
      flex-direction: column;
    }

    .btn {
      width: 100%;
      justify-content: center;
    }
  }
</style>
