import { notFound } from 'next/navigation';
import { getNovelBySlug, getNovelWithChapters } from '@/services/novelService';
import { sanitizeContent } from '@/lib/sanitizeContent';
import { DEFAULT_OG_IMAGE, SITE_NAME } from '@/constants/site';
import { stripHtml } from '@/utils/stringUtils';
import NovelClient from './NovelClient';

export const revalidate = 3600;
export const dynamicParams = true;

export async function generateStaticParams() {
  return [];
}

export async function generateMetadata({ params }) {
  const { novelSlug } = await params;
  const novel = await getNovelBySlug(novelSlug);

  if (!novel) {
    return {
      title: `Novel Tidak Ditemukan | ${SITE_NAME}`,
      description: 'Halaman yang Anda cari tidak tersedia.',
    };
  }

  const rawDesc =
    novel.synopsis || `Baca novel ${novel.title} Bahasa Indonesia di LinkStart ID.`;
  const cleanDescription = stripHtml(rawDesc).substring(0, 160);
  const ogImage = novel.cover_image || DEFAULT_OG_IMAGE;

  return {
    title: `${novel.title} | ${SITE_NAME}`,
    description: cleanDescription,

    alternates: {
      canonical: `/${novelSlug}`,
    },

    openGraph: {
      title: novel.title,
      description: cleanDescription,
      url: `/${novelSlug}`,
      siteName: SITE_NAME,
      images: [
        {
          url: ogImage,
          width: 800,
          height: 600,
          alt: novel.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${novel.title} | ${SITE_NAME}`,
      description: cleanDescription,
      images: [ogImage],
    },
  };
}

export default async function Page({ params }) {
  const { novelSlug } = await params;
  const data = await getNovelWithChapters(novelSlug);

  if (!data) {
    notFound();
  }

  const sanitizedNovel = {
    ...data.novel,
    synopsis: sanitizeContent(data.novel.synopsis || ''),
  };

  return (
    <NovelClient
      initialNovel={sanitizedNovel}
      initialChapters={data.chapters}
    />
  );
}
