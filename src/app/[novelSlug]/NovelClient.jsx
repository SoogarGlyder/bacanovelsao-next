'use client'; 

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useFontSize } from '@/contexts/FontSizeContext'; 
import styles from './NovelDetailPage.module.css';
import Breadcrumbs from '../../components/Breadcrumbs';
import { useGlobalContext } from '../providers';
import { getReadingHistory } from '../../utils/readingHistory';
import RightSidebar from '@/components/RightSidebar';
import RichContentRenderer from '@/components/RichContentRenderer';
import { useTrackView } from '@/hooks/useTrackView';

export default function NovelClient({ initialNovel, initialChapters }) {
  const { setPageSerie, setDropdownSerie, setIsListOpen } = useGlobalContext();
  const { fontSize } = useFontSize();
  const [isListVisible, setIsListVisible] = useState(false);
  const [lastRead, setLastRead] = useState(null);

  const novel = initialNovel;
  const allChapters = initialChapters || [];
  const novelSlug = novel?.novel_slug;

  useTrackView({ type: 'novel', novelSlug });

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
    if (novel) {
        setPageSerie(novel.serie);
        setDropdownSerie(novel.serie);
    }
    setIsListOpen(false); 
    window.scrollTo(0, 0);
  }, [novel, setPageSerie, setDropdownSerie, setIsListOpen]);

  useEffect(() => {
    if (novelSlug) {
      const historyData = getReadingHistory(novelSlug);
      if (historyData) {
        setLastRead(historyData);
      }
    }
  }, [novelSlug]);
  
  if (!novel) return null;

  const firstChapterSlug = allChapters.length > 0 ? allChapters[0].chapter_slug : null;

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
              <Link 
                href={`/${novelSlug}`} 
                className={`${styles.chapterLink} ${styles.activeChapter}`}
              >
              Sinopsis
              </Link>
            </li>
            {allChapters.map((chapterItem) => (
              <li key={chapterItem._id}>
                <Link 
                  href={`/${novelSlug}/${chapterItem.chapter_slug}`}
                  className={styles.chapterLink}
                >
                  {chapterItem.title}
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
            { label: `Sinopsis`, link: null } 
          ]} 
        />
        <div className={styles.chapterHeader}>
          <h1>{novel.title}</h1>
          <h2>Sinopsis</h2>
          <span style={{ fontSize: '0.9rem', color: '#888' }}>
            Sudah dibaca {novel.views ? novel.views.toLocaleString() : 0} kali
          </span>
        </div>
        <hr className={styles.divider} />
        
        <div className={styles.content} style={{ fontSize: `${fontSize}px` }}>
          <RichContentRenderer
            content={novel.synopsis}
            isSanitized={true}
            imageLoading="eager"
            defaultImageAlt="Ilustrasi Novel"
            imageContainerClassName={styles.imageContainer}
            imageWrapperClassName={styles.optimizedImageWrapper}
          />
        </div>

        <div className={styles.navigation}>
          {lastRead && (
            <div className={styles.lastRead}>
              <div>
                <span style={{ display: 'block', fontSize: '0.85rem', marginRight: '20px' }}>
                  Terakhir dibaca:
                </span>
                <strong>
                  {lastRead.chapterTitle}
                </strong>
              </div>
              <Link href={`/${novelSlug}/${lastRead.chapterSlug}`}>
                Lanjut Baca »
              </Link>
            </div>
          )}
          
          {firstChapterSlug && (
            <Link
              href={`/${novelSlug}/${firstChapterSlug}`}
              className={styles.navButton}
            >
              Chapter Pertama &raquo;
            </Link>
          )}
        </div>

        <div className={styles.disclaimer}>
          <p>
            <strong>Disclaimer:</strong> Kami tidak berafiliasi dengan Reki Kawahara, ASCII Media Works, atau 
            pemegang lisensi resmi lainnya. Ini adalah proyek penggemar. Dukung penulis dengan membeli karya aslinya.
          </p>
        </div>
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