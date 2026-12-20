'use client';

import React, { useState, useEffect, useMemo } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useFontSize } from '@/contexts/FontSizeContext'; 
import styles from './BlogPage.module.css';
import Breadcrumbs from '@/components/Breadcrumbs';
import RightSidebar from '@/components/RightSidebar';
import CommentSection from '@/components/CommentSection';
import RichContentRenderer from '@/components/RichContentRenderer';
import { extractHeadings } from '@/lib/sanitizeContent';

export default function BlogClient({ article }) {
  const { fontSize } = useFontSize();
  const [isListVisible, setIsListVisible] = useState(false);
  const [relatedArticles, setRelatedArticles] = useState([]);

  const headings = useMemo(
    () => extractHeadings(article?.content || ''),
    [article?.content]
  );

  useEffect(() => {
    const fetchRelated = async () => {
        try {
            const res = await fetch('/api/articles');
            const data = await res.json();
            
            if (res.ok && Array.isArray(data)) {
                const filtered = data
                    .filter(item => item.slug !== article.slug)
                    .slice(0, 3); // Ambil 3 saja
                setRelatedArticles(filtered);
            }
        } catch (error) {
            console.error("Gagal memuat artikel terkait:", error);
        }
    };

    if (article?.slug) {
        fetchRelated();
    }
  }, [article]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth > 767) {
        setIsListVisible(true);
      }
    }
    const handleResize = () => {
      setIsListVisible(window.innerWidth > 767);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  if (!article) return null;

  const scrollToHeading = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 105; 
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      if (window.innerWidth <= 767) setIsListVisible(false);
    }
  };

  return (
    <div className={styles.holyGrailLayout}>
       <aside className={styles.leftSidebar}>
          <button
            className={styles.mobileToggle}
            onClick={() => setIsListVisible(!isListVisible)}>
            Daftar Isi {isListVisible ? '▴' : '▾'}
          </button>
          <h2 className={styles.leftSidebarTitle}>Daftar Isi</h2>
          
          {isListVisible && (
              <ul className={styles.chapterList}>
                {headings.length > 0 ? (
                  headings.map((head) => (
                    <li key={head.id} style={{ paddingLeft: head.level === '3' ? '0' : '0' }}>
                      <div onClick={() => scrollToHeading(head.id)} className={styles.chapterLink} title={head.text}>
                        <span>{head.text}</span>
                      </div>
                    </li>
                  ))
                ) : (
                  <li style={{ padding: '10px', color: '#888', fontStyle: 'italic' }}>Tidak ada subjudul</li>
                )}
              </ul>
          )}
      </aside>

      <main className={styles.mainContent}>
            <Breadcrumbs 
              items={[{ label: 'Blog', link: '/blog' }, { label: article.title, link: null }]} 
            />
            <div className={styles.chapterHeader}>
              <h1>{article.title}</h1>
              {article.subtitle && <h2>{article.subtitle}</h2>}
              <span style={{ fontSize: '0.9rem', color: '#888' }}>
                {article.date} | {article.author || 'Admin'}
              </span>
            </div>
            
            <hr className={styles.divider} />
            
            <div className={styles.content} style={{ fontSize: `${fontSize}px` }}>
               <RichContentRenderer
                 content={article.content}
                 imageLoading="lazy"
                 defaultImageAlt="Ilustrasi Blog"
                 imageContainerClassName={styles.imageContainer}
                 imageWrapperClassName={styles.optimizedImageWrapper}
                 enableMath={true}
                 enableHeadingIds={true}
               />
            </div>

            {relatedArticles.length > 0 && (
                <div className={styles.relatedSection}>
                    <h3 className={styles.relatedTitle}>Artikel Lainnya</h3>
                    <div className={styles.relatedGrid}>
                        {relatedArticles.map((rel) => (
                            <Link href={`/blog/${rel.slug}`} key={rel._id} className={styles.relatedCard}>
                                <div className={styles.relatedImageWrapper}>
                                    <Image 
                                        src={rel.image || '/images/placeholder-cover.svg'} 
                                        alt={rel.title}
                                        fill
                                        sizes="(max-width: 768px) 100vw, 33vw"
                                        style={{ objectFit: 'cover' }}
                                    />
                                </div>
                                <div className={styles.relatedContent}>
                                    <div className={styles.relatedCardTitle}>{rel.title}</div>
                                    <div className={styles.relatedCardDate}>{rel.date}</div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            )}

            <div style={{ marginTop: '40px', borderTop: '1px solid var(--input-border)'}}>
                <CommentSection 
                    novelSlug="blog" 
                    chapterSlug={article.slug} 
                />
            </div>
      </main>
      <RightSidebar 
        affiliateData={{
          title: article.affiliate_title,
          link: article.affiliate_link,
          image: article.affiliate_image
        }} 
      />

    </div>
  );
}