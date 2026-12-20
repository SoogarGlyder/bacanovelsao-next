/**
 * Normalize text into a URL-safe lowercase hyphenated slug.
 * Used as the single source of truth for novel/article slugs and heading anchor IDs.
 */
export function slugify(text) {
  if (text === null || text === undefined) return '';

  return text
    .toString()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export default slugify;
