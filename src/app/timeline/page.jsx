import React from 'react';
import Link from 'next/link';
import { TIMELINE_DATA } from '@/data/timelineData';
import styles from './Timeline.module.css';

export const metadata = {
  title: 'Timeline Kronologis | linkstart.id',
  description: 'Panduan lengkap timeline kronologis urutan membaca novel Sword Art Online (Main Series dan Progressive) berdasarkan waktu kejadian di dunia Aincrad.',
  alternates: {
    canonical: '/timeline',
  },
};

export default function TimelinePage() {
  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <h1 className={styles.title}>
          Timeline <span className={styles.highlight}>Kronologis</span>
        </h1>
        <p className={styles.subtitle}>
          Daftar kejadian Aincrad secara berurutan (Main Series + Progressive).
        </p>
      </header>
      
      {TIMELINE_DATA.map((block) => (
        <section key={block.id} className={styles.section}>
          <div className={styles.sectionHeader}>
            <h3 className={styles.dateTitle}>{block.date}</h3>
            <span className={styles.eventDescription}>{block.event}</span>
          </div>
          <div className={styles.chapterList}>
            {block.items.map((item, index) => {
              const hasValidUrl = Boolean(item.url && item.url !== '#');
              if (!hasValidUrl) {
                return (
                  <div key={index} className={styles.chapterItem}>
                    <div className={styles.itemContent}>
                      <span className={styles.serieLabel}>{item.serie}</span>
                      <span className={styles.chapterTitle}>{item.title}</span>
                    </div>
                  </div>
                );
              }
              return (
                <Link 
                  key={index} 
                  href={item.url} 
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.chapterItem}
                >
                  <div className={styles.itemContent}>
                    <span className={styles.serieLabel}>{item.serie}</span>
                    <span className={styles.chapterTitle}>{item.title}</span>
                  </div>
                  <div className={styles.arrow}>›</div>
                </Link>
              );
            })}
          </div>

        </section>
      ))}

      <p style={{textAlign: 'center', marginTop: '3rem', opacity: 0.5, fontStyle: 'italic'}}>
        To be continued...
      </p>

    </div>
  );
}