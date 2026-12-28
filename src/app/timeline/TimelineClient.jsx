'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import styles from './Timeline.module.css';

const ARC_CLASS_MAP = {
  aincrad: styles.arcAincrad,
  alfheim: styles.arcAlfheim,
  ggo: styles.arcGgo,
  underworld: styles.arcUnderworld,
  'unital-ring': styles.arcUnitalRing,
};

export default function TimelineClient({
  blocks = [],
  arcs = [],
  allTab,
  defaultArc = 'aincrad',
}) {
  const searchParams = useSearchParams();
  const [selectedArc, setSelectedArc] = useState(null);

  const arcMap = useMemo(
    () => Object.fromEntries(arcs.map((arc) => [arc.id, arc])),
    [arcs]
  );

  const paramArc = searchParams?.get('arc') || null;
  const validParamArc =
    paramArc && (paramArc === 'all' || arcMap[paramArc]) ? paramArc : null;
  const activeArc = selectedArc ?? validParamArc ?? defaultArc;

  const statsByArc = useMemo(() => {
    const counts = {
      all: { blocks: blocks.length, chapters: 0 },
    };
    for (const arc of arcs) {
      counts[arc.id] = { blocks: 0, chapters: 0 };
    }
    for (const block of blocks) {
      const itemCount = Array.isArray(block.items) ? block.items.length : 0;
      counts.all.chapters += itemCount;
      if (block.arc && counts[block.arc]) {
        counts[block.arc].blocks += 1;
        counts[block.arc].chapters += itemCount;
      }
    }
    return counts;
  }, [blocks, arcs]);

  const populatedArcs = useMemo(
    () => arcs.filter((arc) => (statsByArc[arc.id]?.blocks || 0) > 0),
    [arcs, statsByArc]
  );

  const tabs = useMemo(() => [...arcs, allTab], [arcs, allTab]);

  const activeMeta = activeArc === 'all' ? allTab : arcMap[activeArc] || allTab;
  const activeStats = statsByArc[activeArc] || { blocks: 0, chapters: 0 };

  const handleSelectArc = (arcId) => {
    setSelectedArc(arcId);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (arcId === defaultArc) {
        url.searchParams.delete('arc');
      } else {
        url.searchParams.set('arc', arcId);
      }
      window.history.replaceState(null, '', url.pathname + url.search);
    }
  };

  const handleJumpToArc = (arcId) => {
    if (typeof document === 'undefined') return;
    const el = document.getElementById(`timeline-arc-start-${arcId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const firstBlockIndexByArc = useMemo(() => {
    const map = {};
    blocks.forEach((block, index) => {
      if (block.arc && map[block.arc] === undefined) {
        map[block.arc] = index;
      }
    });
    return map;
  }, [blocks]);

  const isAllView = activeArc === 'all';

  return (
    <div className={styles.wrapper}>
      <div className={styles.controls}>
        <div
          className={styles.categoryTabs}
          role="tablist"
          aria-label="Filter timeline berdasarkan arc Sword Art Online"
        >
          {tabs.map((tab) => {
            const isActive = activeArc === tab.id;
            const chapterCount = statsByArc[tab.id]?.chapters || 0;

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => handleSelectArc(tab.id)}
                className={`${styles.categoryBtn} ${
                  isActive ? styles.categoryBtnActive : ''
                }`}
              >
                {tab.label}
                <span className={styles.categoryCount}>{chapterCount}</span>
              </button>
            );
          })}
        </div>

        <div className={styles.resultMeta} aria-live="polite">
          Menampilkan <strong>{activeStats.blocks}</strong> peristiwa (
          <strong>{activeStats.chapters}</strong> chapter)
          {isAllView
            ? ' dari seluruh arc kronologis'
            : ` pada arc ${activeMeta.label}`}
          {' · '}
          {activeMeta.period}. {activeMeta.description}
        </div>

        {isAllView && populatedArcs.length > 1 && (
          <div className={styles.jumpRow} aria-label="Lompat cepat ke arc">
            <span className={styles.jumpLabel}>Lompat ke arc:</span>
            {populatedArcs.map((arc) => (
              <button
                key={arc.id}
                type="button"
                onClick={() => handleJumpToArc(arc.id)}
                className={styles.jumpBtn}
              >
                {arc.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {activeStats.blocks === 0 && (
        <div className={styles.emptyState}>
          Kronologi arc {activeMeta.label} ({activeMeta.period}) sedang disusun
          secara bertahap mengikuti ketersediaan terjemahan chapter di
          linkstart.id.
        </div>
      )}

      <div className={styles.timelineList}>
        {blocks.map((block, blockIndex) => {
          const isVisible = isAllView || block.arc === activeArc;
          const arcInfo = arcMap[block.arc];
          const arcBadgeClass = ARC_CLASS_MAP[block.arc] || '';
          const prevBlock = blockIndex > 0 ? blocks[blockIndex - 1] : null;
          const showEraDivider =
            isAllView &&
            arcInfo &&
            (!prevBlock || prevBlock.arc !== block.arc);
          const isFirstOfArc = firstBlockIndexByArc[block.arc] === blockIndex;

          return (
            <React.Fragment key={block.id}>
              {showEraDivider && (
                <div
                  id={isFirstOfArc ? `timeline-arc-start-${block.arc}` : undefined}
                  className={styles.eraDivider}
                >
                  <span className={`${styles.eraPill} ${arcBadgeClass}`}>
                    {arcInfo.eraLabel}
                  </span>
                  <span className={styles.eraPeriod}>{arcInfo.period}</span>
                </div>
              )}

              <section
                hidden={!isVisible}
                className={`${styles.section} ${
                  !isVisible ? styles.hiddenBlock : ''
                }`}
              >
                <div className={styles.sectionHeader}>
                  <div className={styles.dateGroup}>
                    <div className={styles.dateRow}>
                      <h3 className={styles.dateTitle}>{block.date}</h3>
                      {isAllView && arcInfo && (
                        <span className={`${styles.arcBadge} ${arcBadgeClass}`}>
                          {arcInfo.label}
                        </span>
                      )}
                    </div>
                    {block.subDate && (
                      <span className={styles.subDate}>{block.subDate}</span>
                    )}
                  </div>
                  <span className={styles.eventDescription}>{block.event}</span>
                </div>

                <div className={styles.chapterList}>
                  {(block.items || []).map((item, index) => {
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
            </React.Fragment>
          );
        })}
      </div>

      {activeStats.blocks > 0 && (
        <p className={styles.footerNote}>To be continued...</p>
      )}
    </div>
  );
}
