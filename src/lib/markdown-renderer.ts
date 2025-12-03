import { marked } from 'marked';
import { slugify } from './slugify.js';

/**
 * Represents a parsed component from markdown with its props and content.
 */
interface ComponentMatch {
  /** The component type/name (e.g., 'Counter', 'Alert') */
  type: string;
  /** Parsed props as key-value pairs */
  props: Record<string, any>;
  /** Optional content between component tags */
  content?: string;
  /** The original full match string from markdown */
  fullMatch: string;
}

/**
 * Parses component props from a string format.
 * Supports strings (quoted), numbers, and booleans.
 *
 * @param propsString - Raw props string like 'type="info" count=5 enabled=true'
 * @returns Object with parsed prop key-value pairs
 *
 * @example
 * ```ts
 * parseProps('type="info" count=5') // { type: "info", count: 5 }
 * parseProps('enabled=true') // { enabled: true }
 * ```
 */
function parseProps(propsString: string): Record<string, any> {
  const props: Record<string, any> = {};
  const propRegex = /([\w]+)=(?:"([^"]*)"|(\d+)|(\w+))/g;
  let propMatch;

  while ((propMatch = propRegex.exec(propsString)) !== null) {
    const [, key, stringValue, numberValue, booleanValue] = propMatch;
    if (stringValue !== undefined) props[key] = stringValue;
    else if (numberValue !== undefined) props[key] = parseInt(numberValue);
    else if (booleanValue !== undefined) props[key] = booleanValue === 'true';
  }

  return props;
}

/**
 * Extracts and evaluates script tags to create a variables object.
 *
 * @param markdown - The markdown content potentially containing script tags
 * @returns Object with cleaned markdown and extracted variables
 */
function extractScriptVariables(markdown: string): {
  markdown: string;
  variables: Record<string, string>;
} {
  const variables: Record<string, string> = {};
  let cleanedMarkdown = markdown;

  // Match <script> tags
  const scriptRegex = /<script>([\s\S]*?)<\/script>/g;
  let match;

  while ((match = scriptRegex.exec(markdown)) !== null) {
    const [fullMatch, scriptContent] = match;

    // Extract variable declarations (let varName = 'value';)
    const varRegex = /let\s+([\w]+)\s*=\s*['"`]([\s\S]*?)['"`]\s*;/g;
    let varMatch;

    while ((varMatch = varRegex.exec(scriptContent)) !== null) {
      const [, varName, varValue] = varMatch;
      variables[varName] = varValue;
    }

    // Remove the script tag from markdown
    cleanedMarkdown = cleanedMarkdown.replace(fullMatch, '');
  }

  return { markdown: cleanedMarkdown, variables };
}

/**
 * Replaces variable references {varName} with their actual values.
 *
 * @param text - Text containing variable references
 * @param variables - Object containing variable values
 * @returns Text with variables replaced
 */
function substituteVariables(
  text: string,
  variables: Record<string, string>
): string {
  let result = text;

  for (const [varName, varValue] of Object.entries(variables)) {
    // Replace {varName} with the actual value
    const varRegex = new RegExp(`\\{${varName}\\}`, 'g');
    result = result.replace(varRegex, varValue);
  }

  return result;
}

/**
 * Parses component syntax from markdown: `::ComponentName{props} content ::`
 *
 * All components must be closed with `::` delimiter.
 * Extracts components and replaces them with placeholders for later rendering.
 *
 * @param markdown - The markdown content to parse
 * @param variables - Variables extracted from script tags
 * @returns Object containing HTML with placeholders and extracted components
 *
 * @example
 * ```ts
 * const result = parseComponents('::Counter{initial=10}::');
 * // Returns: {
 * //   html: '<div data-component="0" data-type="Counter"></div>',
 * //   components: [{ type: 'Counter', props: { initial: 10 }, ... }]
 * // }
 * ```
 */
function parseComponents(
  markdown: string,
  variables: Record<string, string> = {}
): {
  html: string;
  components: ComponentMatch[];
} {
  const components: ComponentMatch[] = [];
  let html = markdown;

  // Match ::ComponentName{prop=value} ... :: pattern (all components must close with ::)
  const componentRegex = /::([\w]+)\{([^}]*)\}([\s\S]*?)::/g;

  let match;
  let index = 0;

  while ((match = componentRegex.exec(markdown)) !== null) {
    const [fullMatch, componentType, propsString, content] = match;

    // Parse props from the props string
    const props = parseProps(propsString);

    // Substitute variables in content
    const substitutedContent = substituteVariables(content.trim(), variables);

    const componentData = {
      type: componentType,
      props,
      content: substitutedContent || undefined,
      fullMatch,
    };

    components.push(componentData);

    // Replace with placeholder
    const placeholder = `<div data-component="${index}" data-type="${componentType}"></div>`;
    html = html.replace(fullMatch, placeholder);
    index++;
  }

  return { html, components };
}

/**
 * Splits HTML content into sections based on h2 headings.
 * Each section includes the h2 heading and all content until the next h2.
 *
 * @param html - The HTML content to split
 * @returns Array of section objects with id, heading text, and content
 */
function splitIntoSections(html: string): Array<{
  type: 'section';
  id: string;
  headingText: string;
  content: string;
}> {
  const sections: Array<{
    type: 'section';
    id: string;
    headingText: string;
    content: string;
  }> = [];

  // Split by h2 tags
  const h2Regex = /<h2 id="([^"]+)">\s*<a[^>]*>([^<]+)<\/a>\s*<\/h2>/g;
  const parts: string[] = [];
  const headings: Array<{ id: string; text: string }> = [];

  let lastIndex = 0;
  let match;

  while ((match = h2Regex.exec(html)) !== null) {
    // Add content before this h2
    if (match.index > lastIndex) {
      parts.push(html.substring(lastIndex, match.index));
    }

    // Store heading info
    headings.push({ id: match[1], text: match[2] });

    lastIndex = match.index + match[0].length;
  }

  // Add remaining content
  if (lastIndex < html.length) {
    parts.push(html.substring(lastIndex));
  }

  // Create sections
  for (let i = 0; i < headings.length; i++) {
    sections.push({
      type: 'section',
      id: headings[i].id,
      headingText: headings[i].text,
      content: parts[i + 1] || '', // parts[0] is content before first h2
    });
  }

  return sections;
}

/**
 * Renders markdown to HTML with embedded Svelte component placeholders.
 *
 * This function processes markdown content, extracts custom component syntax,
 * converts the markdown to HTML using marked, and returns both the HTML and
 * component data for client-side hydration.
 *
 * @param markdown - The raw markdown content with optional component syntax
 * @returns Promise resolving to object with rendered HTML and component matches
 *
 * @example
 * ```ts
 * const result = await renderMarkdown(`
 *   # Hello World
 *
 *   ::Counter{initial=10}::
 *
 *   Some text here.
 * `);
 * // result.html contains rendered HTML with component placeholder
 * // result.components contains parsed component data
 * ```
 */
export async function renderMarkdown(markdown: string): Promise<{
  html: string;
  components: ComponentMatch[];
  sections?: Array<{
    type: 'section';
    id: string;
    headingText: string;
    content: string;
  }>;
}> {
  // Extract script variables first
  const { markdown: cleanedMarkdown, variables } =
    extractScriptVariables(markdown);

  // Substitute variables in the markdown content (outside components)
  const markdownWithVars = substituteVariables(cleanedMarkdown, variables);

  // Extract and replace components (with variable substitution in component content)
  const { html: mdWithPlaceholders, components } = parseComponents(
    markdownWithVars,
    variables
  );

  // Configure marked renderer for anchor links
  const renderer = new marked.Renderer();
  const originalHeading = renderer.heading.bind(renderer);

  renderer.heading = ({ text, depth }) => {
    const id = slugify(text);
    const level = depth;

    return `
      <h${level} id="${id}">
        <a href="#${id}" class="heading-anchor" aria-label="Link to ${text}">
          ${text}
        </a>
      </h${level}>
    `;
  };

  // Render markdown to HTML with custom renderer
  const html = await marked.parse(mdWithPlaceholders, {
    gfm: true,
    breaks: false,
    renderer,
  });

  // Split into sections for h2 headings
  const sections = splitIntoSections(html);

  return { html, components, sections };
}

export type { ComponentMatch };
