'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useFontSize } from '@/contexts/FontSizeContext'; 
import styles from './ChapterReadPage.module.css';
import Breadcrumbs from '@/components/Breadcrumbs';
import { useGlobalContext } from '@/app/providers'; 
import { saveReadingHistory } from '@/utils/readingHistory';
import CommentSection from '@/components/CommentSection';
import RightSidebar from '@/components/RightSidebar';
import RichContentRenderer from '@/components/RichContentRenderer';
import { useTrackView } from '@/hooks/useTrackView';

export default function ChapterClient({
  novel, 
  chapter, 
  allChapters, 
  prevChapter, 
  nextChapter,
  nextNovelSlug = null,
  readingTime: initialReadingTime,
}) {
  const { setPageSerie } = useGlobalContext();
  const { fontSize } = useFontSize(); 
  const [isListVisible, setIsListVisible] = useState(false);

  const novelSlug = novel?.novel_slug;
  const chapterSlug = chapter?.chapter_slug;

  useTrackView({
    type: 'chapter',
    chapterId: chapter?._id,
    novelSlug,
    chapterSlug,
  });

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    } 
  }, [chapter]);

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

  useEffect(() => {
    if (novel && novel.serie) {
      setPageSerie(novel.serie);
    }

    if (chapter && novel) {
       saveReadingHistory(
          novel.novel_slug,
          chapter.chapter_slug,
          chapter.title,
          chapter.chapter_number
       );
    }
  }, [novel, chapter, setPageSerie]);
  
  if (!chapter || !novel) return null;

  const fallbackWordCount = chapter.content
    ? chapter.content.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).filter(Boolean).length
    : 0;
  const readingTime =
    typeof initialReadingTime === 'number'
      ? initialReadingTime
      : Math.ceil(fallbackWordCount / 200);

  const prevHref = prevChapter
    ? `/${novelSlug}/${prevChapter.chapter_slug}`
    : `/${novelSlug}`;
  const nextHref = nextChapter
    ? `/${novelSlug}/${nextChapter.chapter_slug}`
    : nextNovelSlug
      ? `/${nextNovelSlug}`
      : '/';

  return (
    <div className={styles.holyGrailLayout}>
       <aside className={styles.leftSidebar}>
          <button
          className={styles.mobileToggle}
          onClick={() => setIsListVisible(!isListVisible)}>
          Daftar Chapter {isListVisible ? '▴' : '▾'}
        </button>

        <h2 className={styles.leftSidebarTitle}>
           Daftar Chapter
        </h2>
        
        {isListVisible && (
            <ul className={styles.chapterList}>
              <li>
                <Link href={`/${novelSlug}`} className={styles.chapterLink}>
                  Sinopsis
                </Link>
              </li>
              {allChapters.map((item) => (
                <li key={item._id}>
                  <Link 
                    href={`/${novelSlug}/${item.chapter_slug}`}
                    className={`${styles.chapterLink} ${
                      item.chapter_slug === chapterSlug ? styles.activeChapter : ''
                    }`}
                  >
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
        )}
      </aside>

      <main className={styles.mainContent}>
            <Breadcrumbs 
              items={[
                { label: novel.title, link: `/${novelSlug}` }, 
                { label: chapter.title, link: null }
              ]} 
            />
            <div className={styles.chapterHeader}>
              <h1>{novel.title}</h1>
              <h2>{chapter.title}</h2>
              <span style={{ fontSize: '0.9rem', color: '#888' }}>
                Estimasi waktu baca: {readingTime} menit
              </span>
            </div>
            
            <hr className={styles.divider} />
            <div className={styles.content} style={{ fontSize: `${fontSize}px` }}>
               <RichContentRenderer
                 content={chapter.content}
                 isSanitized={true}
                 imageLoading="lazy"
                 defaultImageAlt="Ilustrasi Novel"
                 imageContainerClassName={styles.imageContainer}
                 imageWrapperClassName={styles.optimizedImageWrapper}
               />
            </div>

            <div className={styles.navigation}>
              <Link href={prevHref} className={styles.navButton}>
                {prevChapter ? '« Chapter Sebelumnya' : '« Sinopsis'}
              </Link>

              <Link href={nextHref} className={styles.navButton}>
                {nextChapter ? 'Chapter Selanjutnya »' : 'Novel Selanjutnya »'}
              </Link>
            </div>

            <CommentSection 
              novelSlug={novelSlug} 
              chapterSlug={chapterSlug} 
            />
      </main>
      <RightSidebar 
        affiliateData={{
          title: novel.affiliate_title,
          link: novel.affiliate_link,
          image: novel.affiliate_image
        }} 
      />
    </div>
  );
}