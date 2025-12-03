import { readdir, readFile } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';
import type { ContentItem, ContentSection } from './content.js';
import { marked } from 'marked';

interface SectionWithOrder extends ContentSection {
  order: number;
}

const CONTENT_DIR = join(process.cwd(), 'content');

interface ParsedFrontMatter {
  metadata: Record<string, any>;
  content: string;
}

/**
 * Extracts front matter and content from a markdown file
 */
function parseFrontMatter(fileContent: string): ParsedFrontMatter {
  const frontMatterMatch = fileContent.match(
    /^---\n([\s\S]*?)\n---\n([\s\S]*)$/
  );

  if (!frontMatterMatch) {
    return { metadata: {}, content: fileContent };
  }

  const [, frontMatterText, content] = frontMatterMatch;
  const metadata: Record<string, any> = {};

  // Simple YAML parser for basic front matter
  frontMatterText.split('\n').forEach((line) => {
    const match = line.match(/^(\w+):\s*(.*)$/);
    if (match) {
      const [, key, value] = match;
      metadata[key] = value.replace(/^['"]|['"]$/g, ''); // Remove quotes
    }
  });

  return { metadata, content: content.trim() };
}

/**
 * Converts folder name to readable title
 */
function folderNameToTitle(folderName: string): string {
  return folderName
    .replace(/^\d+-/, '') // Remove number prefix
    .replace(/-/g, ' ') // Replace dashes with spaces
    .replace(/\b\w/g, (l) => l.toUpperCase()); // Capitalize words
}

/**
 * Converts folder name to slug
 */
function folderNameToSlug(folderName: string): string {
  return folderName.replace(/^\d+-/, '');
}

interface TitleAndSlug {
  title: string;
  slug: string;
}

/**
 * Converts file name to readable title and slug
 */
function fileNameToTitleAndSlug(fileName: string): TitleAndSlug {
  const slug = fileName
    .replace(/\.md$/, '') // Remove .md extension
    .replace(/^\d+-/, ''); // Remove number prefix

  const title = slug
    .replace(/-/g, ' ') // Replace dashes with spaces
    .replace(/\b\w/g, (l) => l.toUpperCase()); // Capitalize words

  return { title, slug };
}

/**
 * Reads the content folder structure dynamically from the file system
 */
export async function getContentStructureFromFS(): Promise<ContentSection[]> {
  try {
    if (!existsSync(CONTENT_DIR)) {
      console.warn('Content directory does not exist:', CONTENT_DIR);
      return [];
    }

    const entries = await readdir(CONTENT_DIR, { withFileTypes: true });
    const sections: SectionWithOrder[] = [];

    for (const entry of entries) {
      // Skip the blog directory (9-blog)
      if (
        entry.isDirectory() &&
        /^\d+-.+/.test(entry.name) &&
        entry.name !== '9-blog'
      ) {
        const sectionPath = join(CONTENT_DIR, entry.name);
        const sectionFiles = await readdir(sectionPath);

        // Filter out index.md and get only numbered content files
        const contentFiles = sectionFiles.filter(
          (file) =>
            file.endsWith('.md') &&
            file !== 'index.md' &&
            /^\d+-.+\.md$/.test(file)
        );

        const items: ContentItem[] = [];

        for (const fileName of contentFiles) {
          const filePath = join(sectionPath, fileName);
          const { title, slug } = fileNameToTitleAndSlug(fileName);
          const order = parseInt(fileName.match(/^(\d+)-/)?.[1] || '0');

          items.push({
            title,
            slug,
            path: `${entry.name}/${fileName}`,
            section: folderNameToTitle(entry.name),
            sectionSlug: folderNameToSlug(entry.name),
            order,
          });
        }

        // Sort items by order
        items.sort((a, b) => a.order - b.order);

        const sectionOrder = parseInt(entry.name.match(/^(\d+)-/)?.[1] || '0');

        sections.push({
          title: folderNameToTitle(entry.name),
          slug: folderNameToSlug(entry.name),
          items,
          order: sectionOrder,
        });
      }
    }

    // Sort sections by order
    sections.sort((a, b) => a.order - b.order);

    return sections;
  } catch (error) {
    console.error('Error reading content structure from filesystem:', error);
    return [];
  }
}

interface ContentResult {
  content: string;
  metadata: Record<string, any>;
}

/**
 * Loads content from a markdown file on the server side
 */
export async function loadContentFromFS(
  relativePath: string
): Promise<ContentResult | null> {
  try {
    const fullPath = join(CONTENT_DIR, relativePath);

    if (!existsSync(fullPath)) {
      console.warn('Content file does not exist:', fullPath);
      return null;
    }

    const fileContent = await readFile(fullPath, 'utf-8');
    const { metadata, content } = parseFrontMatter(fileContent);

    return { metadata, content };
  } catch (error) {
    console.error('Error loading content from filesystem:', error);
    return null;
  }
}

/**
 * Finds a content item by section and slug using the filesystem
 */
export async function findContentBySectionAndSlugFromFS(
  sectionSlug: string,
  contentSlug: string
): Promise<ContentItem | null> {
  const structure = await getContentStructureFromFS();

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
