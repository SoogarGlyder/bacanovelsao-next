import { notFound } from 'next/navigation';
import { getChapterReadData } from '@/services/chapterService';
import { getNovelBySlug } from '@/services/novelService';
import { sanitizeContent } from '@/lib/sanitizeContent';
import { DEFAULT_OG_IMAGE, SITE_NAME, SITE_URL } from '@/constants/site';
import { stripHtml } from '@/utils/stringUtils';
import ChapterClient from './ChapterClient';

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  try {
    const { novelSlug, chapterSlug } = await params;
    const data = await getChapterReadData(novelSlug, chapterSlug);

    if (!data) {
      const novel = await getNovelBySlug(novelSlug);
      if (!novel) {
        return { title: `Novel Tidak Ditemukan | ${SITE_NAME}` };
      }
      return {
        title: `Chapter Tidak Ditemukan | ${novel.title} | ${SITE_NAME}`,
      };
    }

    const { novel, chapter } = data;
    const rawContent = chapter.content || `Baca ${novel.title} ${chapter.title}`;
    const descPreview = stripHtml(rawContent).substring(0, 160);
    const ogImage = novel.cover_image || DEFAULT_OG_IMAGE;
    const currentUrl = `/${novelSlug}/${chapterSlug}`;

    return {
      title: `${chapter.title} | ${novel.title} | ${SITE_NAME}`,
      description: descPreview,

      alternates: {
        canonical: currentUrl,
      },

      openGraph: {
        title: `${chapter.title} | ${novel.title}`,
        description: descPreview,
        url: currentUrl,
        type: 'article',
        siteName: SITE_NAME,
        images: [
          {
            url: ogImage,
            width: 800,
            height: 600,
            alt: `${novel.title} - ${chapter.title}`,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: `${chapter.title} | ${novel.title} | ${SITE_NAME}`,
        description: descPreview,
        images: [ogImage],
      },
    };
  } catch (error) {
    console.error('Metadata Error:', error);
    return {
      title: SITE_NAME,
      description: 'Baca Novel Sword Art Online Bahasa Indonesia Lengkap.',
    };
  }
}

export default async function Page({ params }) {
  const { novelSlug, chapterSlug } = await params;
  const data = await getChapterReadData(novelSlug, chapterSlug);

  if (!data) {
    notFound();
  }

  const { novel, chapter, allChapters, prevChapter, nextChapter, nextNovel } =
    data;

  const plainText = stripHtml(chapter.content || '').trim();
  const wordCount = plainText ? plainText.split(/\s+/).length : 0;
  const readingTime = Math.ceil(wordCount / 200);

  const sanitizedChapter = {
    ...chapter,
    content: sanitizeContent(chapter.content || ''),
  };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Beranda',
        item: SITE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: novel.title,
        item: `${SITE_URL}/${novelSlug}`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: chapter.title,
        item: `${SITE_URL}/${novelSlug}/${chapterSlug}`,
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <ChapterClient
        novel={novel}
        chapter={sanitizedChapter}
        allChapters={allChapters}
        prevChapter={prevChapter}
        nextChapter={nextChapter}
        nextNovelSlug={nextNovel?.novel_slug || null}
        readingTime={readingTime}
      />
    </>
  );
}
