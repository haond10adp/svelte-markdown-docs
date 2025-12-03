<script lang="ts">
  import Counter from './mdx/Counter.svelte';
  import Alert from './mdx/Alert.svelte';
  import Callout from './mdx/Callout.svelte';
  import CopySection from './CopySection.svelte';
  import type { ComponentMatch } from '$lib/markdown-renderer';

  interface Props {
    html: string;
    components: ComponentMatch[];
    sections?: Array<{
      type: 'section';
      id: string;
      headingText: string;
      content: string;
    }>;
  }

  let { html, components, sections = [] }: Props = $props();

  // Component registry
  // Add your custom components here and import them above
  const componentMap: Record<string, any> = {
    Counter,
    Alert,
    Callout,
  };

  // Split HTML into parts around component placeholders
  interface HtmlPart {
    type: 'html' | 'component';
    content?: string;
    componentIndex?: number;
  }

  function processHtmlWithComponents(htmlContent: string): HtmlPart[] {
    const result: HtmlPart[] = [];
    let currentHtml = htmlContent;

    // Sort components by their appearance in the HTML
    const sortedComponents = components.map((comp, index) => ({ comp, index }));

    sortedComponents.forEach(({ comp, index }) => {
      const placeholder = `<div data-component="${index}" data-type="${comp.type}"></div>`;
      const placeholderIndex = currentHtml.indexOf(placeholder);

      if (placeholderIndex !== -1) {
        // Add HTML before the placeholder
        if (placeholderIndex > 0) {
          result.push({
            type: 'html',
            content: currentHtml.substring(0, placeholderIndex),
          });
        }

        // Add component
        result.push({
          type: 'component',
          componentIndex: index,
        });

        // Update current HTML to everything after placeholder
        currentHtml = currentHtml.substring(
          placeholderIndex + placeholder.length
        );
      }
    });

    // Add any remaining HTML
    if (currentHtml) {
      result.push({
        type: 'html',
        content: currentHtml,
      });
    }

    return result;
  }

  // Extract content before the first h2
  const contentBeforeFirstH2 = $derived.by(() => {
    if (sections.length === 0) {
      return html;
    }

    // Find the position of the first h2
    const firstH2Regex = /<h2 id="[^"]+">[\s\S]*?<\/h2>/;
    const match = html.match(firstH2Regex);

    if (match && match.index !== undefined) {
      return html.substring(0, match.index);
    }

    return '';
  });

  const partsBeforeFirstH2 = $derived.by(() => {
    if (sections.length === 0) {
      return processHtmlWithComponents(html);
    }
    return contentBeforeFirstH2
      ? processHtmlWithComponents(contentBeforeFirstH2)
      : [];
  });

  function renderParts(parts: HtmlPart[]) {
    return parts;
  }
</script>

<div class="markdown-content">
  <!-- Content before first h2 (if any) -->
  {#if sections.length === 0}
    <!-- No sections, render all content normally -->
    {#each partsBeforeFirstH2 as part}
      {#if part.type === 'html'}
        {@html part.content}
      {:else if part.type === 'component' && part.componentIndex !== undefined}
        {@const component = components[part.componentIndex]}
        {@const Component = componentMap[component.type]}
        {#if Component}
          <Component {...component.props}>
            {#if component.content}
              {@html component.content}
            {/if}
          </Component>
        {/if}
      {/if}
    {/each}
  {:else}
    <!-- Render content before first h2 -->
    {#each partsBeforeFirstH2 as part}
      {#if part.type === 'html'}
        {@html part.content}
      {:else if part.type === 'component' && part.componentIndex !== undefined}
        {@const component = components[part.componentIndex]}
        {@const Component = componentMap[component.type]}
        {#if Component}
          <Component {...component.props}>
            {#if component.content}
              {@html component.content}
            {/if}
          </Component>
        {/if}
      {/if}
    {/each}

    <!-- Render sections with copy buttons -->
    {#each sections as section}
      {@const sectionParts = processHtmlWithComponents(section.content)}
      <CopySection
        sectionId={section.id}
        headingText={section.headingText}
        content={section.content}
      >
        {#snippet children()}
          {#each sectionParts as part}
            {#if part.type === 'html'}
              {@html part.content}
            {:else if part.type === 'component' && part.componentIndex !== undefined}
              {@const component = components[part.componentIndex]}
              {@const Component = componentMap[component.type]}
              {#if Component}
                <Component {...component.props}>
                  {#if component.content}
                    {@html component.content}
                  {/if}
                </Component>
              {/if}
            {/if}
          {/each}
        {/snippet}
      </CopySection>
    {/each}
  {/if}
</div>
