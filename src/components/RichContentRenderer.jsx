'use client';

import React, { useMemo } from 'react';
import Image from 'next/image';
import parse, { attributesToProps, domToReact } from 'html-react-parser';
import 'katex/dist/katex.min.css';
import { BlockMath, InlineMath } from 'react-katex';
import { ALLOWED_IMAGE_HOSTS } from '@/constants/site';
import {
  sanitizeContent,
  extractTextFromDomNode,
  getUniqueHeadingId,
} from '@/lib/sanitizeContent';
import { slugify } from '@/utils/slugify';

function hasClass(domNode, targetClass) {
  const classAttr = domNode?.attribs?.class;
  if (!classAttr || typeof classAttr !== 'string') return false;
  return classAttr.trim().split(/\s+/).includes(targetClass);
}

function isAllowedNextImageSrc(src) {
  if (!src || typeof src !== 'string') return false;
  const trimmed = src.trim();
  if (!trimmed) return false;

  // Local path starting with a single '/' (exclude protocol-relative '//')
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return true;
  }

  try {
    const parsedUrl = new URL(trimmed);
    return (
      parsedUrl.protocol === 'https:' &&
      ALLOWED_IMAGE_HOSTS.includes(parsedUrl.hostname.toLowerCase())
    );
  } catch {
    return false;
  }
}

export default function RichContentRenderer({
  content,
  isSanitized = false,
  imageLoading = 'lazy',
  defaultImageAlt = 'Ilustrasi Novel',
  imageContainerClassName,
  imageWrapperClassName,
  enableMath = true,
  enableHeadingIds = false,
}) {
  const renderedContent = useMemo(() => {
    if (!content) return null;

    const cleanHtml = isSanitized ? content : sanitizeContent(content);
    const seenHeadingIds = new Map();

    const options = {
      replace: (domNode) => {
        if (domNode.type !== 'tag') return undefined;

        if (enableMath && hasClass(domNode, 'math-block')) {
          const mathExpression =
            domNode.attribs?.['data-math'] || extractTextFromDomNode(domNode).trim();
          if (mathExpression) {
            return (
              <div
                className="math-block"
                style={{
                  overflowX: 'auto',
                  margin: '15px 0',
                  textAlign: 'center',
                  padding: '10px',
                  background: 'var(--input-bg)',
                  borderRadius: '8px',
                }}
              >
                <BlockMath math={mathExpression} />
              </div>
            );
          }
        }

        if (enableMath && hasClass(domNode, 'math-inline')) {
          const mathExpression =
            domNode.attribs?.['data-math'] || extractTextFromDomNode(domNode).trim();
          if (mathExpression) {
            return (
              <span className="math-inline-wrapper" style={{ margin: '0 2px' }}>
                <InlineMath math={mathExpression} />
              </span>
            );
          }
        }

        if (hasClass(domNode, 'chapter-image-center')) {
          const containerClass = ['chapter-image-center', imageContainerClassName]
            .filter(Boolean)
            .join(' ');
          return (
            <div className={containerClass}>
              {domToReact(domNode.children, options)}
            </div>
          );
        }

        if (domNode.name === 'img') {
          const { src, alt, title } = domNode.attribs || {};
          if (!src || !src.trim()) return null;

          const trimmedSrc = src.trim();
          const imageAlt = alt || defaultImageAlt;

          if (isAllowedNextImageSrc(trimmedSrc)) {
            return (
              <div className={imageWrapperClassName}>
                <Image
                  src={trimmedSrc}
                  alt={imageAlt}
                  title={title}
                  width={0}
                  height={0}
                  sizes="(max-width: 768px) 100vw, 800px"
                  style={{ width: '100%', height: 'auto' }}
                  loading={imageLoading}
                  quality={85}
                />
              </div>
            );
          }

          return (
            <div className={imageWrapperClassName}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={trimmedSrc}
                alt={imageAlt}
                title={title}
                loading={imageLoading}
                style={{ maxWidth: '100%', height: 'auto' }}
              />
            </div>
          );
        }

        if (enableHeadingIds && (domNode.name === 'h2' || domNode.name === 'h3')) {
          const text = extractTextFromDomNode(domNode).replace(/\s+/g, ' ').trim();
          const baseId = domNode.attribs?.id || slugify(text) || 'section';
          const id = getUniqueHeadingId(baseId, seenHeadingIds);
          const HeadingTag = domNode.name;
          const restProps = attributesToProps(domNode.attribs || {});
          delete restProps.id;

          return (
            <HeadingTag {...restProps} id={id}>
              {domToReact(domNode.children, options)}
            </HeadingTag>
          );
        }

        return undefined;
      },
    };

    return parse(cleanHtml, options);
  }, [
    content,
    isSanitized,
    imageLoading,
    defaultImageAlt,
    imageContainerClassName,
    imageWrapperClassName,
    enableMath,
    enableHeadingIds,
  ]);

  return renderedContent;
}
