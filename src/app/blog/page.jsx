import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './Blog.module.css';
import { getPublicArticles } from '@/services/articleService';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_ORG_NAME, SITE_URL } from '@/constants/site';

export const revalidate = 3600;

export const metadata = {
  title: `Blog & Artikel | ${SITE_NAME}`,
  description: 'Update berita terbaru, panduan, pembahasan mendalam, dan teori menarik seputar dunia novel Sword Art Online dan Underworld hanya di linkstart.id.',
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Blog & Artikel',
    description: 'Update berita terbaru, panduan, pembahasan mendalam, dan teori menarik seputar dunia novel Sword Art Online dan Underworld hanya di linkstart.id.',
    url: '/blog',
    siteName: SITE_NAME,
    locale: 'id_ID',
    type: 'website',
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: `Blog ${SITE_ORG_NAME}`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `Blog & Artikel | ${SITE_NAME}`,
    description: 'Update berita terbaru, panduan, pembahasan mendalam, dan teori menarik seputar dunia novel Sword Art Online dan Underworld hanya di linkstart.id.',
    images: [DEFAULT_OG_IMAGE],
  },
};

export default async function ArticleListPage() {
  const articles = await getPublicArticles();
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: `Blog & Artikel ${SITE_ORG_NAME}`,
    description: 'Kumpulan artikel dan berita terbaru seputar Sword Art Online.',
    url: `${SITE_URL}/blog`,
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: articles.map((article, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        url: `${SITE_URL}/blog/${article.slug}`,
        name: article.title,
      })),
    },
  };

  return (
    <div className={styles.container}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className={styles.header}>
        <h1 className={styles.pageTitle}>Artikel & Berita</h1>
        <p className={styles.pageSubtitle}>
          Update terbaru, panduan, dan pembahasan mendalam dunia Sword Art Online.
        </p>
      </div>

      {articles.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '50px 0', color: '#888' }}>
          <p>Belum ada artikel yang diterbitkan.</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {articles.map((article) => {
            const displayImage = article.image || DEFAULT_OG_IMAGE;

            return (
              <Link href={`/blog/${article.slug}`} key={article._id} className={styles.card}>
                <div className={styles.imageWrapper}>
                  <Image
                    src={displayImage}
                    alt={article.title}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    style={{ objectFit: 'cover' }}
                    className={styles.cardImage}
                  />
                </div>
                <div className={styles.cardContent}>
                  <div className={styles.meta}>
                    <span className={styles.date}>{article.date}</span>
                    <span className={styles.tag}>
                      {Array.isArray(article.tags) && article.tags.length > 0 ? article.tags[0] : 'Umum'}
                    </span>
                  </div>
                  <h2 className={styles.cardTitle}>{article.title}</h2>
                  <p className={styles.cardExcerpt}>{article.excerpt}</p>
                  <span className={styles.readMore}>Baca Selengkapnya &rarr;</span>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
