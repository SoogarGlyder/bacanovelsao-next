'use client';

import React, { useState, useEffect, useMemo, useCallback } from 'react';
import CategoryFilter from '@/components/Home/CategoryFilter';
import HomeGrid from '@/components/Home/HomeGrid';
import gridStyles from '@/components/Home/HomeGrid.module.css';
import {
  DEFAULT_SERIE_ID,
  NOVEL_SERIES,
  SERIE_IDS,
} from '@/constants/series';

export default function HomeCatalog({ initialNovels = [] }) {
  const [activeTab, setActiveTab] = useState(DEFAULT_SERIE_ID);

  const novelsBySerie = useMemo(() => {
    const grouped = {};
    for (const serie of NOVEL_SERIES) {
      grouped[serie.id] = [];
    }

    for (const novel of initialNovels) {
      if (novel?.serie && Object.prototype.hasOwnProperty.call(grouped, novel.serie)) {
        grouped[novel.serie].push(novel);
      }
    }

    return grouped;
  }, [initialNovels]);

  useEffect(() => {
    const syncFromUrl = () => {
      const params = new URLSearchParams(window.location.search);
      const serieParam = params.get('serie');
      if (serieParam && SERIE_IDS.includes(serieParam)) {
        setActiveTab(serieParam);
      } else {
        setActiveTab(DEFAULT_SERIE_ID);
      }
    };

    syncFromUrl();
    window.addEventListener('popstate', syncFromUrl);
    return () => window.removeEventListener('popstate', syncFromUrl);
  }, []);

  const handleSelectTab = useCallback((serieId) => {
    const nextSerie = SERIE_IDS.includes(serieId) ? serieId : DEFAULT_SERIE_ID;
    setActiveTab(nextSerie);

    if (typeof window !== 'undefined') {
      const targetUrl =
        nextSerie === DEFAULT_SERIE_ID ? '/' : `/?serie=${nextSerie}`;
      window.history.replaceState(null, '', targetUrl);
    }
  }, []);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        width: '100%',
        paddingBottom: '20px',
      }}
    >
      <CategoryFilter
        activeTab={activeTab}
        setActiveTab={handleSelectTab}
      />
      {NOVEL_SERIES.map((serie) => {
        const isActive = activeTab === serie.id;
        return (
          <section
            key={serie.id}
            aria-label={serie.name}
            hidden={!isActive}
            className={isActive ? undefined : gridStyles.hiddenGroup}
          >
            <HomeGrid
              novels={novelsBySerie[serie.id]}
              eagerCount={serie.id === DEFAULT_SERIE_ID ? 4 : 0}
            />
          </section>
        );
      })}
    </div>
  );
}
