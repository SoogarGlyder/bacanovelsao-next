import sanitizeHtml from 'sanitize-html';
import { htmlToDOM } from 'html-react-parser';
import { slugify } from '@/utils/slugify';

const ALLOWED_TAGS = Array.from(
  new Set([
    ...sanitizeHtml.defaults.allowedTags,
    'img',
    'div',
    'span',
    'br',
    'hr',
    'h2',
    'h3',
    'blockquote',
    'ul',
    'ol',
    'li',
    'b',
    'strong',
    'i',
    'em',
    'a',
    'p',
    'bdi',
  ])
);

const ALLOWED_ATTRIBUTES = {
  ...sanitizeHtml.defaults.allowedAttributes,
  img: ['src', 'alt', 'width', 'height', 'title', 'class', 'style'],
  div: ['class', 'style', 'id', 'data-math'],
  span: ['class', 'style', 'id', 'data-math'],
  p: ['class', 'style', 'id'],
  a: ['href', 'name', 'target', 'rel', 'id', 'class', 'title'],
  h2: ['id', 'class', 'style'],
  h3: ['id', 'class', 'style'],
  blockquote: ['class', 'style', 'id'],
  ul: ['class', 'style', 'id'],
  ol: ['class', 'style', 'id'],
  li: ['class', 'style', 'id'],
  hr: ['class', 'style'],
  b: ['class', 'style'],
  strong: ['class', 'style'],
  i: ['class', 'style'],
  em: ['class', 'style'],
  bdi: ['class', 'style', 'dir'],
};

const SANITIZE_OPTIONS = {
  allowedTags: ALLOWED_TAGS,
  allowedAttributes: ALLOWED_ATTRIBUTES,
  allowedSchemes: ['http', 'https', 'data', 'mailto'],
};

/**
 * Isolate Hebrew/RTL glyphs (such as "א" in Unital Ring) inside <bdi> tags
 * so adjacent Latin punctuation does not flip direction in browsers.
 */
function isolateRtlGlyphs(html) {
  return html.replace(
    /(<bdi\b[^>]*>[\s\S]*?<\/bdi>|<[^>]+>)|([\u0590-\u05FF]+)/g,
    (match, existingTag, hebrew) =>
      existingTag ? existingTag : `<bdi class="ur-glyph">${hebrew}</bdi>`
  );
}

/**
 * Sanitize raw HTML content from MongoDB while keeping 100% compatibility with
 * legacy novel/chapter/blog markup (chapter-image-center, dinkus, KaTeX, newline spacers).
 */
export function sanitizeContent(rawHtml, { convertNewlines = true } = {}) {
  if (!rawHtml) return '';

  const prepared = convertNewlines
    ? rawHtml.toString().replace(/\r?\n/g, '<div style="height: 0.75em;"></div>')
    : rawHtml.toString();

  const withIsolatedBidi = isolateRtlGlyphs(prepared);

  return sanitizeHtml(withIsolatedBidi, SANITIZE_OPTIONS);
}

/**
 * Recursively extract plain text from html-react-parser / domhandler AST nodes.
 * Prevents "[object-object]" anchor IDs when headings contain nested tags like <em> or <strong>.
 */
export function extractTextFromDomNode(node) {
  if (!node) return '';
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) {
    return node.map(extractTextFromDomNode).join('');
  }
  if (node.type === 'text') {
    return node.data || '';
  }
  if (Array.isArray(node.children) && node.children.length > 0) {
    return node.children.map(extractTextFromDomNode).join('');
  }
  if (node.attribs && node.attribs['data-math']) {
    return node.attribs['data-math'];
  }
  return '';
}

/**
 * Produce a deterministic unique anchor ID within a single document pass.
 */
export function getUniqueHeadingId(baseId, seenIds) {
  const normalizedBase = baseId || 'section';
  const count = seenIds.get(normalizedBase) || 0;
  seenIds.set(normalizedBase, count + 1);
  return count === 0 ? normalizedBase : `${normalizedBase}-${count + 1}`;
}

/**
 * Extract Table of Contents headings (<h2> and <h3>) from HTML using the exact same
 * recursive AST traversal and ID generator used by RichContentRenderer.
 */
export function extractHeadings(html, { isSanitized = false } = {}) {
  if (!html) return [];

  const cleanHtml = isSanitized ? html : sanitizeContent(html);
  const nodes = htmlToDOM(cleanHtml);
  const headings = [];
  const seenIds = new Map();

  const walk = (nodeList) => {
    if (!Array.isArray(nodeList)) return;

    for (const node of nodeList) {
      if (node.type === 'tag' && (node.name === 'h2' || node.name === 'h3')) {
        const text = extractTextFromDomNode(node).replace(/\s+/g, ' ').trim();
        if (text) {
          const baseId = node.attribs?.id || slugify(text) || 'section';
          const id = getUniqueHeadingId(baseId, seenIds);
          headings.push({
            level: node.name === 'h3' ? '3' : '2',
            text,
            id,
          });
        }
      }

      if (Array.isArray(node.children) && node.children.length > 0) {
        walk(node.children);
      }
    }
  };

  walk(nodes);
  return headings;
}