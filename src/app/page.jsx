import React from 'react';
import HomeCatalog from '@/components/Home/HomeCatalog';
import { getCatalogNovels } from '@/services/novelService';

export const revalidate = 3600;

export default async function HomePage() {
  const novels = await getCatalogNovels();

  return <HomeCatalog initialNovels={novels} />;
}
