import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import sanitizeHtml from 'sanitize-html';
import { WIKI_DATA } from '@/data/wikiData'; 
import styles from './WikiDetail.module.css';
import WikiImageViewer from './WikiImageViewer';

const WIKI_SANITIZE_OPTIONS = {
  allowedTags: ['em', 'strong', 'i', 'b', 'a', 'br', 'span', 'ul', 'ol', 'li'],
  allowedAttributes: {
    a: ['href', 'target', 'rel'],
    span: ['class', 'style'],
  },
};

const formatDescription = (text) => {
  if (!text) return null;
  return text
    .split('\n')
    .filter((paragraph) => paragraph.trim() !== '')
    .map((paragraph, index) => (
      <p 
        key={index} 
        className={styles.descParagraph}
        dangerouslySetInnerHTML={{ __html: sanitizeHtml(paragraph, WIKI_SANITIZE_OPTIONS) }}
      />
    ));
};

const formatInfoValue = (text) => {
  if (!text) return '-';
  return text.split('\n').map((line, idx) => (
    <div 
      key={idx}
      dangerouslySetInnerHTML={{ __html: sanitizeHtml(line, WIKI_SANITIZE_OPTIONS) }}
    />
  ));
};

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = WIKI_DATA[slug];

  if (!data) {
    return { title: 'Halaman Tidak Ditemukan | linkstart.id' };
  }

  const cleanDescription = data.description 
    ? data.description.replace(/<[^>]*>?/gm, '') 
    : 'Detail Karakter';

  return {
    title: `${data.name} | Wiki | linkstart.id`,
    description: cleanDescription.substring(0, 160) + '...',
    alternates: {
      canonical: `/wiki/${slug}`,
    },
  };
}

export default async function WikiDetailPage({ params }) {
  
  const { slug } = await params;
  const entry = WIKI_DATA[slug];

  if (!entry) {
    return notFound();
  }

  const mainImage = entry.images && entry.images.length > 0 ? entry.images[0].url : null;
  const plainDescription = entry.description
    ? entry.description.replace(/<[^>]*>?/gm, '')
    : '';

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': entry.type === 'character' ? 'Person' : 
             entry.type === 'guild' ? 'Organization' :
             entry.type === 'location' ? 'Place' : 'Thing',
    name: entry.name,
    description: plainDescription,
    image: mainImage ? `https://www.linkstart.id${mainImage}` : undefined,
    url: `https://www.linkstart.id/wiki/${slug}`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://www.linkstart.id/wiki/${slug}`
    }
  };
  
  const jsonLdScript = (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );

  const getThemeClass = (type) => {
    if (type === 'guild') return styles.themeGuild;       
    if (type === 'location') return styles.themeLocation; 
    if (type === 'system') return styles.themeSystem;
    return styles.themeCharacter;                         
  };

  const getAccentColor = () => {
    if (entry.type === 'guild') return '#ef4444'; // Merah
    if (entry.type === 'location') return '#10b981'; // Hijau
    if (entry.type === 'system') return '#f59e0b'; // Amber
    return '#3b82f6'; // Biru (Default Character)
  };

  return (
    <div className={styles.container}>
      {jsonLdScript}
      
      <Link href="/wiki" className={styles.backLink}>
        &larr; Kembali ke Database
      </Link>

      <div className={styles.card}>
        <div className={`${styles.header} ${getThemeClass(entry.type)}`}>
          <span className={styles.typeBadge}>{entry.type}</span>
          <h1 className={styles.name}>{entry.name}</h1>
          <p className={styles.subtitle}>{entry.subtitle}</p>
        </div>

        <div className={styles.body}>
          <div className={styles.leftColumn}>
            <div style={{ width: '100%', marginBottom: '20px' }}>
              <WikiImageViewer 
                images={entry.images} 
                altText={entry.name} 
              />
            </div>
            {entry.info && (
              <div className={styles.infoBox}>
                <div 
                  className={styles.infoBoxHeader} 
                  style={{ backgroundColor: getAccentColor() }}
                >
                  Personal Information
                </div>
                <table className={styles.infoTable}>
                  <tbody>
                    {entry.info.map((item, idx) => (
                      <tr key={idx}>
                        <td className={styles.infoLabel}>{item.label}</td>
                        <td className={styles.infoValue}>
                          {formatInfoValue(item.value)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className={styles.rightColumn}>
            <div className={styles.descSection}>
               <h3 className={styles.sectionTitle}>Deskripsi</h3>
               <div className={styles.description}>
                  {formatDescription(entry.description)}
               </div>
            </div>
            {entry.spoilerDetails && (
              <div className={styles.descSection}>
                <h3 className={styles.sectionTitle}>Detail Cerita</h3>
                <details className={styles.spoilerBox}>
                  <summary className={styles.spoilerSummary}>
                    Tampilkan detail cerita (mengandung spoiler)
                  </summary>
                  <div className={styles.spoilerBody}>
                    {formatDescription(entry.spoilerDetails)}
                  </div>
                </details>
              </div>
            )}
            {entry.glossaryNotes && (
              <div className={styles.descSection}>
                <h3 className={styles.sectionTitle}>Catatan Padanan Istilah</h3>
                <div className={styles.notesBox}>
                  {formatDescription(entry.glossaryNotes)}
                </div>
              </div>
            )}
            {entry.stats && (
              <div className={styles.statsContainer}>
                <h3 className={styles.sectionTitle}>Game Stats</h3>
                <div className={styles.statsGrid}>
                  {entry.stats.map((stat, idx) => (
                    <div key={idx} className={styles.statItem}>
                      <span className={styles.statLabel}>{stat.label}</span>
                      <span className={styles.statValue}>{stat.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {entry.appearances && entry.appearances.length > 0 && (
              <div className={styles.timelineSection}>
                <h3 className={styles.sectionTitle}>Kejadian</h3>
                <ul className={styles.timelineList}>
                  {entry.appearances.map((item, idx) => {
                    const hasValidUrl = Boolean(item.url && item.url !== '#');
                    return (
                      <li key={idx}>
                        {hasValidUrl ? (
                          <Link href={item.url} className={styles.timelineLink}>
                            📖 {item.title}
                          </Link>
                        ) : (
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: '10px',
                              padding: '12px',
                              borderRadius: '8px',
                              color: 'var(--foreground)',
                              opacity: 0.85,
                              background: 'rgba(255,255,255,0.02)',
                              marginBottom: '8px',
                            }}
                          >
                            📖 {item.title}
                          </div>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>

    </div>
  );
}