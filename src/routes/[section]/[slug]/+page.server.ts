import { error } from '@sveltejs/kit';
import {
  loadContentFromFS,
  findContentBySectionAndSlugFromFS,
} from '$lib/content-server.js';
import { renderMarkdown } from '$lib/markdown-renderer.js';

export const load = async ({
  params,
}: {
  params: { section: string; slug: string };
}) => {
  const contentItem = await findContentBySectionAndSlugFromFS(
    params.section,
    params.slug
  );

  if (!contentItem) {
    throw error(404, `Content not found: ${params.section}/${params.slug}`);
  }

  const result = await loadContentFromFS(contentItem.path);

  if (!result) {
    throw error(500, `Failed to load content: ${contentItem.path}`);
  }

  // Render markdown with component support
  const { html, components, sections } = await renderMarkdown(result.content);

  return {
    content: html,
    components,
    sections,
    metadata: result.metadata,
    contentItem,
  };
};
