'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import styles from './WikiIndex.module.css';

export default function WikiList({ allData }) {
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState('all');
  const [seriesFilter, setSeriesFilter] = useState('all');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredData = allData.filter(([slug, data]) => {
    const searchableFields = [
      slug,
      data.name,
      data.subtitle,
      ...(Array.isArray(data.aliases) ? data.aliases : []),
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase();

    const matchSearch = !normalizedQuery || searchableFields.includes(normalizedQuery);
    const matchType = typeFilter === 'all' || data.type === typeFilter;
    const matchSeries = seriesFilter === 'all' || (data.series && data.series.includes(seriesFilter));

    return matchSearch && matchType && matchSeries;
  });

  const handleReset = () => {
    setSearchQuery('');
    setTypeFilter('all');
    setSeriesFilter('all');
  };

  return (
    <>
      <div className={styles.filterBar}>
        <div className={styles.searchWrapper}>
          <input
            type="text"
            placeholder="Cari karakter, guild, atau lokasi..."
            aria-label="Cari di ensiklopedia utama"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <div className={styles.selectWrapper}>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            aria-label="Filter jenis entitas"
            className={styles.dropdown}
          >
            <option value="all">Semua Jenis</option>
            <option value="character">Karakter</option>
            <option value="guild">Guild</option>
            <option value="location">Lokasi</option>
            <option value="system">Sistem</option>
            <option value="race">Ras</option>
          </select>
        </div>

        <div className={styles.selectWrapper}>
          <select
            value={seriesFilter}
            onChange={(e) => setSeriesFilter(e.target.value)}
            aria-label="Filter seri atau arc"
            className={styles.dropdown}
          >
            <option value="all">Semua Seri</option>
            <option value="sao">Aincrad (SAO)</option>
            <option value="alo">Fairy Dance (ALO)</option>
            <option value="ggo">Phantom Bullet (GGO)</option>
            <option value="alicization">Alicization</option>
            <option value="progressive">SAO Progressive</option>
          </select>
        </div>

        {(searchQuery !== '' || typeFilter !== 'all' || seriesFilter !== 'all') && (
          <button type="button" onClick={handleReset} className={styles.resetBtn}>
            Reset
          </button>
        )}
      </div>

      <div className={styles.grid}>
        {filteredData.map(([slug, data]) => {
          const thumbnail = data.images && data.images.length > 0 ? data.images[0].url : null;

          return (
            <Link key={slug} href={`/wiki/${slug}`} className={styles.card}>
              <div className={styles.imageFrame}>
                {thumbnail ? (
                  <Image
                    src={thumbnail}
                    alt={data.name}
                    fill
                    style={{ objectFit: 'cover' }}
                    sizes="(max-width: 768px) 50vw, 300px"
                  />
                ) : (
                  <div className={styles.placeholder}>?</div>
                )}
                <span className={`${styles.badge} ${styles[data.type] || styles.character}`}>
                  {data.type}
                </span>
              </div>
              <div className={styles.cardContent}>
                <h3 className={styles.cardTitle}>{data.name}</h3>
                <p className={styles.cardSubtitle}>{data.subtitle}</p>
              </div>
            </Link>
          );
        })}

        {filteredData.length === 0 && (
          <div className={styles.emptyState}>
            Tidak ditemukan data &quot;{searchQuery}&quot; dengan filter tersebut.
          </div>
        )}
      </div>
    </>
  );
}
