'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import styles from './CategoryFilter.module.css';
import { DEFAULT_SERIE_ID, NOVEL_SERIES } from '@/constants/series';

export default function CategoryFilter({ activeTab, setActiveTab }) {
  const navRef = useRef(null);
  const [maskStyle, setMaskStyle] = useState({});

  const updateMask = () => {
    const el = navRef.current;
    if (!el) return;

    const { scrollLeft, scrollWidth, clientWidth } = el;
    const isAtStart = scrollLeft <= 0;
    const isAtEnd = scrollWidth - scrollLeft - clientWidth <= 1;
    let maskImage = '';

    if (window.innerWidth > 1023) {
      maskImage = '';
    } else if (isAtStart) {
      maskImage = 'linear-gradient(to right, black 85%, transparent 100%)';
    } else if (isAtEnd) {
      maskImage = 'linear-gradient(to right, transparent 0%, black 15%)';
    } else {
      maskImage = 'linear-gradient(to right, transparent 0%, black 15%, black 85%, transparent 100%)';
    }

    setMaskStyle({
      maskImage: maskImage,
      WebkitMaskImage: maskImage,
    });
  };

  useEffect(() => {
    updateMask();
    window.addEventListener('resize', updateMask);
    return () => window.removeEventListener('resize', updateMask);
  }, []);

  const handleTabClick = (event, serieId) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }

    event.preventDefault();
    setActiveTab(serieId);
  };

  return (
    <div className={styles.wrapper}>
      <nav
        aria-label="Kategori Seri Novel"
        className={styles.filterContainer}
        ref={navRef}
        onScroll={updateMask}
        style={maskStyle}
      >
        {NOVEL_SERIES.map((tab) => {
          const isActive = activeTab === tab.id;
          const href = tab.id === DEFAULT_SERIE_ID ? '/' : `/?serie=${tab.id}`;

          return (
            <Link
              key={tab.id}
              href={href}
              scroll={false}
              onClick={(event) => handleTabClick(event, tab.id)}
              className={`${styles.filterItem} ${isActive ? styles.active : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              {tab.name}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
