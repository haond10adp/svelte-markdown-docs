import { base } from '$app/paths';

export interface ContentItem {
  title: string;
  slug: string;
  path: string;
  section: string;
  sectionSlug: string;
  order: number;
}

export interface ContentSection {
  title: string;
  slug: string;
  items: ContentItem[];
}

/**
 * Reads the content folder structure dynamically from the server
 */
export async function getContentStructure(): Promise<ContentSection[]> {
  try {
    const response = await fetch('/api/content-structure');
    if (!response.ok) {
      throw new Error(`Failed to fetch content structure: ${response.status}`);
    }
    const structure: ContentSection[] = await response.json();
    return structure;
  } catch (error) {
    console.error('Error fetching content structure:', error);
    // Fallback to empty structure if API fails
    return [];
  }
}

/**
 * Generates the URL for a content item
 */
export function getContentItemURL(item: ContentItem): string {
  return `${base}/${item.sectionSlug}/${item.slug}`;
}

/**
 * Finds a content item by section and slug
 */
export async function findContentBySectionAndSlug(
  sectionSlug: string,
  contentSlug: string
): Promise<ContentItem | null> {
  const structure = await getContentStructure();

  for (const section of structure) {
    if (section.slug === sectionSlug) {
      const item = section.items.find((item) => item.slug === contentSlug);
      if (item) {
        return item;
      }
    }
  }

  return null;
}
