'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import styles from './WikiGlossary.module.css';

const CATEGORY_CLASS_MAP = {
  Karakter: styles.catKarakter,
  Lokasi: styles.catLokasi,
  Sistem: styles.catSistem,
  Skill: styles.catSkill,
  Item: styles.catItem,
  Organisasi: styles.catOrganisasi,
  Lainnya: styles.catLainnya,
};

function buildSearchHaystack(item) {
  return [
    item.term,
    item.originalTerm,
    item.category,
    item.description,
    ...(Array.isArray(item.series) ? item.series : []),
    ...(Array.isArray(item.aliases) ? item.aliases : []),
  ]
    .filter(Boolean)
    .join(' ')
    .toLowerCase();
}

export default function WikiGlossary({
  items = [],
  categories = [],
  validWikiSlugs = [],
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const validSlugSet = useMemo(() => new Set(validWikiSlugs), [validWikiSlugs]);

  const indexedItems = useMemo(
    () =>
      items.map((item) => ({
        item,
        haystack: buildSearchHaystack(item),
      })),
    [items]
  );

  const categoryCounts = useMemo(() => {
    const counts = { all: items.length };
    for (const cat of categories) {
      counts[cat] = 0;
    }
    for (const item of items) {
      if (item.category && Object.prototype.hasOwnProperty.call(counts, item.category)) {
        counts[item.category] += 1;
      } else {
        counts.Lainnya = (counts.Lainnya || 0) + 1;
      }
    }
    return counts;
  }, [items, categories]);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const visibilityList = useMemo(
    () =>
      indexedItems.map(({ item, haystack }) => {
        const matchCategory =
          activeCategory === 'all' || item.category === activeCategory;
        const matchSearch =
          !normalizedQuery || haystack.includes(normalizedQuery);
        return matchCategory && matchSearch;
      }),
    [indexedItems, activeCategory, normalizedQuery]
  );

  const visibleCount = useMemo(
    () => visibilityList.filter(Boolean).length,
    [visibilityList]
  );

  const hasActiveFilter = normalizedQuery !== '' || activeCategory !== 'all';

  const handleReset = () => {
    setSearchQuery('');
    setActiveCategory('all');
  };

  return (
    <div className={styles.wrapper}>
      <div className={styles.controls}>
        <div className={styles.searchRow}>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari istilah Indonesia, Inggris, atau Jepang (mis. NerveGear, Sword Skill, Cor)..."
            aria-label="Cari istilah glosarium"
            className={styles.searchInput}
          />
          {hasActiveFilter && (
            <button
              type="button"
              onClick={handleReset}
              className={styles.resetBtn}
            >
              Reset
            </button>
          )}
        </div>

        <div
          className={styles.categoryTabs}
          role="tablist"
          aria-label="Filter kategori glosarium"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeCategory === 'all'}
            onClick={() => setActiveCategory('all')}
            className={`${styles.categoryBtn} ${
              activeCategory === 'all' ? styles.categoryBtnActive : ''
            }`}
          >
            Semua
            <span className={styles.categoryCount}>{categoryCounts.all}</span>
          </button>

          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`${styles.categoryBtn} ${
                  isActive ? styles.categoryBtnActive : ''
                }`}
              >
                {category}
                <span className={styles.categoryCount}>
                  {categoryCounts[category] || 0}
                </span>
              </button>
            );
          })}
        </div>

        <div className={styles.resultMeta} aria-live="polite">
          Menampilkan <strong>{visibleCount}</strong> dari{' '}
          <strong>{items.length}</strong> istilah
          {activeCategory !== 'all' ? ` pada kategori ${activeCategory}` : ''}
          {normalizedQuery ? ` untuk "${searchQuery.trim()}"` : ''}.
        </div>
      </div>

      <div className={styles.glossaryGrid}>
        {items.map((item, index) => {
          const isVisible = visibilityList[index];
          const hasWikiPage = Boolean(
            item.relatedWikiSlug && validSlugSet.has(item.relatedWikiSlug)
          );
          const showOriginal =
            item.originalTerm &&
            item.originalTerm.trim().toLowerCase() !==
              item.term.trim().toLowerCase();
          const categoryClass =
            CATEGORY_CLASS_MAP[item.category] || styles.catLainnya;

          return (
            <article
              key={item.id}
              id={`glossary-${item.id}`}
              hidden={!isVisible}
              className={`${styles.glossaryCard} ${
                !isVisible ? styles.hiddenItem : ''
              }`}
            >
              <div className={styles.cardHeader}>
                <div className={styles.termGroup}>
                  <h3 className={styles.termTitle}>{item.term}</h3>
                  {showOriginal && (
                    <p className={styles.originalTerm}>{item.originalTerm}</p>
                  )}
                </div>
                <span className={`${styles.categoryBadge} ${categoryClass}`}>
                  {item.category || 'Lainnya'}
                </span>
              </div>

              <p className={styles.description}>{item.description}</p>

              <div className={styles.cardFooter}>
                {Array.isArray(item.series) && item.series.length > 0 && (
                  <div className={styles.seriesList} aria-label="Seri terkait">
                    {item.series.map((serieLabel) => (
                      <span key={serieLabel} className={styles.seriesTag}>
                        {serieLabel}
                      </span>
                    ))}
                  </div>
                )}

                {hasWikiPage && (
                  <Link
                    href={`/wiki/${item.relatedWikiSlug}`}
                    className={styles.wikiLink}
                  >
                    Artikel Lengkap &rarr;
                  </Link>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {items.length === 0 && (
        <div className={styles.emptyState}>
          Belum ada entri glosarium yang ditambahkan.
        </div>
      )}

      {items.length > 0 && visibleCount === 0 && (
        <div className={styles.emptyState}>
          Tidak ditemukan istilah yang cocok dengan pencarian &quot;{searchQuery.trim()}&quot;
          {activeCategory !== 'all' ? ` di kategori ${activeCategory}` : ''}.
        </div>
      )}
    </div>
  );
}
