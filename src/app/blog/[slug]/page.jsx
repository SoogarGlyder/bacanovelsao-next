import React from 'react';
import { notFound } from 'next/navigation';
import { getArticleBySlug, getRelatedArticles } from '@/services/articleService';
import { sanitizeContent, extractHeadings } from '@/lib/sanitizeContent';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_ORG_NAME, SITE_URL } from '@/constants/site';
import BlogClient from './BlogClient';

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);

  if (!article || article.isPublished === false) {
    notFound();
  }

  const ogImage = article.image || DEFAULT_OG_IMAGE;

  return {
    title: `${article.title} | ${SITE_NAME}`,
    description: article.excerpt,
    alternates: {
      canonical: `/blog/${slug}`,
    },

    openGraph: {
      title: article.title,
      description: article.excerpt,
      url: `/blog/${slug}`,
      siteName: SITE_NAME,
      locale: 'id_ID',
      type: 'article',
      publishedTime: article.createdAt,
      authors: [SITE_ORG_NAME],
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },

    twitter: {
      card: 'summary_large_image',
      title: `${article.title} | ${SITE_NAME}`,
      description: article.excerpt,
      images: [ogImage],
    },
  };
}

export default async function ArticleDetailPage({ params }) {
  const { slug } = await params;
  const [article, relatedArticles] = await Promise.all([
    getArticleBySlug(slug),
    getRelatedArticles(slug, 3),
  ]);

  if (!article || article.isPublished === false) return notFound();

  const sanitizedContent = sanitizeContent(article.content || '');
  const headings = extractHeadings(sanitizedContent, { isSanitized: true });
  const sanitizedArticle = {
    ...article,
    content: sanitizedContent,
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.excerpt,
    image: article.image ? [article.image] : [`${SITE_URL}${DEFAULT_OG_IMAGE}`],
    datePublished: article.createdAt,
    dateModified: article.updatedAt || article.createdAt,
    author: {
      '@type': 'Organization',
      name: SITE_ORG_NAME,
      url: SITE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_ORG_NAME,
      logo: {
        '@type': 'ImageObject',
        url: `${SITE_URL}/icon-512.png`,
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BlogClient
        article={sanitizedArticle}
        relatedArticles={relatedArticles}
        headings={headings}
      />
    </>
  );
}
