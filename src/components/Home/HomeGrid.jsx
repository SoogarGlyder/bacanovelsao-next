import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { DEFAULT_COVER_PLACEHOLDER } from '@/constants/site';
import styles from './HomeGrid.module.css';

export default function HomeGrid({ novels = [], eagerCount = 4 }) {
  if (!novels || novels.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px', opacity: 0.7, color: 'var(--foreground)' }}>
        <p>Belum ada novel di kategori ini.</p>
      </div>
    );
  }

  return (
    <div className={styles.gallery}>
      {novels.map((novel, index) => {
        const href = `/${novel.novel_slug}`;
        return (
          <Link
            key={novel._id}
            href={href}
            className={styles.card}
          >
            <div style={{ position: 'relative', width: '100%', height: '100%' }}>
              <Image
                src={novel.cover_image || DEFAULT_COVER_PLACEHOLDER}
                alt={novel.title}
                fill
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                className={styles.cardImage}
                loading={index < eagerCount ? 'eager' : 'lazy'}
              />
            </div>
            <figcaption className={styles.caption}>
              {novel.title}
            </figcaption>
          </Link>
        );
      })}
    </div>
  );
}
