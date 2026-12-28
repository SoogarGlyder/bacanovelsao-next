import React, { Suspense } from 'react';
import {
  DEFAULT_TIMELINE_ARC,
  TIMELINE_ALL_TAB,
  TIMELINE_ARCS,
  TIMELINE_DATA,
} from '@/data/timelineData';
import styles from './Timeline.module.css';
import TimelineClient from './TimelineClient';

export const metadata = {
  title: 'Timeline Kronologis SAO | linkstart.id',
  description:
    'Panduan lengkap timeline kronologis urutan membaca novel Sword Art Online lintas arc: Aincrad (Main Series & Progressive), ALfheim, GGO, Underworld, hingga Unital Ring.',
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
          Urutan kejadian kanon Sword Art Online per arc maupun keseluruhan dari
          Aincrad hingga Unital Ring.
        </p>
      </header>

      <Suspense fallback={null}>
        <TimelineClient
          blocks={TIMELINE_DATA}
          arcs={TIMELINE_ARCS}
          allTab={TIMELINE_ALL_TAB}
          defaultArc={DEFAULT_TIMELINE_ARC}
        />
      </Suspense>
    </div>
  );
}
