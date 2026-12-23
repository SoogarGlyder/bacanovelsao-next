import React from 'react';
import { WIKI_DATA } from '@/data/wikiData';
import { GLOSSARY_CATEGORIES, GLOSSARY_DATA } from '@/data/glossaryData';
import styles from './WikiIndex.module.css';
import WikiList from './WikiList';
import WikiGlossary from './WikiGlossary';

export const metadata = {
  title: 'Database, Ensiklopedia & Glosarium SAO | linkstart.id',
  description:
    'Kumpulan ensiklopedia karakter, guild, lokasi, serta glosarium istilah resmi dan padanan terjemahan dunia Sword Art Online.',
  alternates: {
    canonical: '/wiki',
  },
};

export default function WikiIndexPage() {
  const wikiList = Object.entries(WIKI_DATA);
  const validWikiSlugs = Object.keys(WIKI_DATA);

  return (
    <div className={styles.container}>
      <header className={styles.hero}>
        <h1 className={styles.title}>
          DATABASE <span className={styles.highlight}>SAO</span>
        </h1>
        <p className={styles.subtitle}>
          Arsip lengkap ensiklopedia karakter, guild, dunia Aincrad, dan glosarium istilah terjemahan.
        </p>
        <nav className={styles.jumpNav} aria-label="Navigasi bagian wiki">
          <a href="#ensiklopedia" className={styles.jumpLink}>
            Ensiklopedia Utama
            <span className={styles.jumpCount}>{wikiList.length}</span>
          </a>
          <a href="#glosarium" className={styles.jumpLink}>
            Glosarium Istilah
            <span className={styles.jumpCount}>{GLOSSARY_DATA.length}</span>
          </a>
        </nav>
      </header>

      <section id="ensiklopedia" className={styles.section} aria-labelledby="ensiklopedia-heading">
        <div className={styles.sectionHeader}>
          <h2 id="ensiklopedia-heading" className={styles.sectionTitle}>
            Ensiklopedia Utama
          </h2>
          <p className={styles.sectionDesc}>
            Profil mendalam untuk karakter utama, organisasi besar, lokasi ikonik, dan sistem inti SAO.
          </p>
        </div>
        <WikiList allData={wikiList} />
      </section>

      <section id="glosarium" className={styles.section} aria-labelledby="glosarium-heading">
        <div className={styles.sectionHeader}>
          <h2 id="glosarium-heading" className={styles.sectionTitle}>
            Glosarium Istilah
          </h2>
          <p className={styles.sectionDesc}>
            Kamus cepat istilah, <em>sword skill</em>, <em>item</em>, lokasi, dan padanan terjemahan resmi Indonesia–Inggris/Jepang.
          </p>
        </div>
        <WikiGlossary
          items={GLOSSARY_DATA}
          categories={GLOSSARY_CATEGORIES}
          validWikiSlugs={validWikiSlugs}
        />
      </section>
    </div>
  );
}
