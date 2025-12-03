<script lang="ts">
  import type { Snippet } from 'svelte';

  interface Props {
    sectionId: string;
    headingText: string;
    content: string;
    children: Snippet;
  }

  let { sectionId, headingText, content, children }: Props = $props();

  let copied = $state(false);
  let copyTimeout: NodeJS.Timeout | null = null;

  async function copyAsMarkdown() {
    try {
      // Get the section content element
      const sectionContentElement = document.getElementById(
        `${sectionId}-content`
      );
      if (!sectionContentElement) return;

      // Extract markdown from the section
      const markdown = extractMarkdownFromSection(sectionContentElement);

      // Copy to clipboard
      await navigator.clipboard.writeText(markdown);

      // Show feedback
      copied = true;
      if (copyTimeout) clearTimeout(copyTimeout);
      copyTimeout = setTimeout(() => {
        copied = false;
      }, 2000);
    } catch (error) {
      console.error('Failed to copy:', error);
    }
  }

  function extractMarkdownFromSection(element: HTMLElement): string {
    let markdown = `## ${headingText}\n\n`;

    // Get all direct children of the section-content div
    const children = Array.from(element.children);

    children.forEach((child) => {
      markdown += convertElementToMarkdown(child);
    });

    return markdown.trim();
  }

  function convertElementToMarkdown(element: Element, depth = 0): string {
    const tagName = element.tagName.toLowerCase();

    switch (tagName) {
      case 'h3':
        return `\n### ${getTextWithFormatting(element)}\n\n`;
      case 'h4':
        return `\n#### ${getTextWithFormatting(element)}\n\n`;
      case 'h5':
        return `\n##### ${getTextWithFormatting(element)}\n\n`;
      case 'h6':
        return `\n###### ${getTextWithFormatting(element)}\n\n`;
      case 'p':
        return `${getTextWithFormatting(element)}\n\n`;
      case 'ul':
        return convertListToMarkdown(element, false);
      case 'ol':
        return convertListToMarkdown(element, true);
      case 'blockquote':
        return convertBlockquoteToMarkdown(element);
      case 'pre':
        return convertCodeBlockToMarkdown(element);
      case 'table':
        return convertTableToMarkdown(element);
      case 'hr':
        return '\n---\n\n';
      case 'div':
        // Handle divs by processing their children
        let result = '';
        Array.from(element.children).forEach((child) => {
          result += convertElementToMarkdown(child, depth);
        });
        return result;
      default:
        // For other elements, try to get text with formatting
        const text = getTextWithFormatting(element);
        return text ? `${text}\n\n` : '';
    }
  }

  function getTextWithFormatting(element: Element): string {
    let result = '';

    element.childNodes.forEach((node) => {
      if (node.nodeType === Node.TEXT_NODE) {
        result += node.textContent || '';
      } else if (node.nodeType === Node.ELEMENT_NODE) {
        const el = node as Element;
        const tag = el.tagName.toLowerCase();

        switch (tag) {
          case 'code':
            result += `\`${el.textContent}\``;
            break;
          case 'strong':
          case 'b':
            result += `**${el.textContent}**`;
            break;
          case 'em':
          case 'i':
            result += `*${el.textContent}*`;
            break;
          case 'a':
            const href = el.getAttribute('href') || '';
            // Skip anchor links for headings
            if (!el.classList.contains('heading-anchor')) {
              result += `[${el.textContent}](${href})`;
            } else {
              result += el.textContent;
            }
            break;
          case 'br':
            result += '\n';
            break;
          default:
            result += el.textContent || '';
        }
      }
    });

    return result;
  }

  function convertListToMarkdown(
    element: Element,
    ordered: boolean,
    indent = ''
  ): string {
    let markdown = '';
    const items = element.querySelectorAll(':scope > li');
    items.forEach((item, index) => {
      const prefix = ordered ? `${index + 1}. ` : '- ';

      // Check if item has nested lists
      const nestedList = item.querySelector('ul, ol');
      if (nestedList) {
        // Get text before nested list
        const textNode = Array.from(item.childNodes)
          .filter(
            (node) =>
              node.nodeType === Node.TEXT_NODE ||
              (node.nodeType === Node.ELEMENT_NODE &&
                (node as Element).tagName.toLowerCase() !== 'ul' &&
                (node as Element).tagName.toLowerCase() !== 'ol')
          )
          .map((node) => node.textContent)
          .join('');

        markdown += `${indent}${prefix}${textNode.trim()}\n`;

        // Process nested list
        const isNestedOrdered = nestedList.tagName.toLowerCase() === 'ol';
        markdown += convertListToMarkdown(
          nestedList,
          isNestedOrdered,
          indent + '  '
        );
      } else {
        markdown += `${indent}${prefix}${getTextWithFormatting(item)}\n`;
      }
    });
    return markdown + (indent === '' ? '\n' : '');
  }

  function convertBlockquoteToMarkdown(element: Element): string {
    let content = '';

    // Process children elements
    Array.from(element.children).forEach((child) => {
      const text = getTextWithFormatting(child);
      content += text + '\n';
    });

    // If no children, use text content
    if (!content.trim()) {
      content = element.textContent || '';
    }

    const lines = content
      .trim()
      .split('\n')
      .filter((line) => line.trim());
    return lines.map((line) => `> ${line}`).join('\n') + '\n\n';
  }

  function convertCodeBlockToMarkdown(element: Element): string {
    const code = element.querySelector('code');
    const codeText = code ? code.textContent : element.textContent;
    // Try to detect language from class name
    const className = code?.className || '';
    const langMatch = className.match(/language-(\w+)/);
    const lang = langMatch ? langMatch[1] : '';
    return `\`\`\`${lang}\n${codeText}\n\`\`\`\n\n`;
  }

  function convertTableToMarkdown(element: Element): string {
    let markdown = '';
    const rows = element.querySelectorAll('tr');

    rows.forEach((row, rowIndex) => {
      const cells = row.querySelectorAll('th, td');
      const cellTexts = Array.from(cells).map((cell) => cell.textContent || '');
      markdown += '| ' + cellTexts.join(' | ') + ' |\n';

      // Add separator after header row
      if (rowIndex === 0 && row.querySelector('th')) {
        markdown += '| ' + cellTexts.map(() => '---').join(' | ') + ' |\n';
      }
    });

    return markdown + '\n';
  }
</script>

<div class="copy-section-wrapper">
  <div class="section-header">
    <h2 id={sectionId}>
      <a
        href="#{sectionId}"
        class="heading-anchor"
        aria-label="Link to {headingText}"
      >
        {headingText}
      </a>
    </h2>
    <button
      class="copy-section-button"
      onclick={copyAsMarkdown}
      aria-label="Copy section as markdown"
      title="Copy as Markdown"
    >
      {#if copied}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <polyline points="20 6 9 17 4 12"></polyline>
        </svg>
        <span class="button-text">Copied!</span>
      {:else}
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"
          ></path>
        </svg>
        <span class="button-text">Copy MD</span>
      {/if}
    </button>
  </div>
  <div class="section-content" id="{sectionId}-content">
    {@render children()}
  </div>
</div>

<style>
  .copy-section-wrapper {
    position: relative;
  }

  .section-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 1rem;
    margin: 3rem 0 1.5rem 0;
    border-bottom: 1px solid var(--sk-back-4);
    padding-bottom: 0.5rem;
  }

  .section-header h2 {
    font-size: 1.875rem;
    font-weight: 600;
    font-family: var(--font-family-heading);
    color: var(--sk-text-1);
    margin: 0;
    line-height: 1.3;
    flex: 1;
    min-width: 0;
  }

  .section-header h2 .heading-anchor {
    color: inherit;
    text-decoration: none;
    position: relative;
    display: block;
  }

  .section-header h2 .heading-anchor::before {
    content: '#';
    position: absolute;
    left: -1.5rem;
    color: var(--sk-theme-1);
    opacity: 0;
    transition: opacity 0.2s;
    font-weight: 400;
  }

  .section-header h2:hover .heading-anchor::before {
    opacity: 0.6;
  }

  .section-header h2 .heading-anchor:hover::before {
    opacity: 1;
  }

  .copy-section-button {
    display: flex;
    align-items: center;
    gap: 0.375rem;
    padding: 0.375rem 0.75rem;
    font-size: 0.75rem;
    font-weight: 500;
    color: var(--sk-text-2);
    background: var(--sk-back-2);
    border: 1px solid var(--sk-back-4);
    border-radius: 4px;
    cursor: pointer;
    transition: all 0.2s;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .copy-section-button:hover {
    color: var(--sk-theme-1);
    background: var(--sk-back-3);
    border-color: var(--sk-theme-1);
  }

  .copy-section-button svg {
    flex-shrink: 0;
  }

  .button-text {
    display: inline-block;
  }

  /* Responsive adjustments */
  @media (max-width: 768px) {
    .section-header h2 {
      font-size: 1.5rem;
    }

    .copy-section-button {
      padding: 0.25rem 0.5rem;
      font-size: 0.7rem;
    }

    .button-text {
      display: none;
    }
  }

  @media (max-width: 640px) {
    .section-header {
      margin: 1.75rem 0 0.875rem 0;
    }

    .section-header h2 {
      font-size: 1.375rem;
    }

    .copy-section-button {
      padding: 0.25rem 0.5rem;
    }
  }

  @media (max-width: 480px) {
    .section-header {
      margin: 1.5rem 0 0.75rem 0;
    }

    .section-header h2 {
      font-size: 1.25rem;
    }
  }
</style>
