/**
 * Generates a URL-friendly slug from text.
 * Converts to lowercase, removes special characters, replaces spaces with hyphens.
 *
 * @param text - The text to convert to a slug
 * @returns URL-friendly slug
 *
 * @example
 * ```ts
 * slugify('Hello World!') // 'hello-world'
 * slugify('TypeScript & JavaScript') // 'typescript-javascript'
 * ```
 */
export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '') // Remove special characters
    .replace(/[\s_-]+/g, '-') // Replace spaces/underscores with single hyphen
    .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
}
