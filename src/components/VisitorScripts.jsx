'use client';

import { usePathname } from 'next/navigation';
import { GoogleAnalytics } from '@next/third-parties/google';
import { SpeedInsights } from '@vercel/speed-insights/next';
import { Analytics } from '@vercel/analytics/next';
import FloatingSettings from '@/components/FloatingSettings';

export default function VisitorScripts() {
  const pathname = usePathname();

  if (pathname?.startsWith('/admin')) {
    return null;
  }

  return (
    <>
      <script
        async
        src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4365395677457990"
        crossOrigin="anonymous"
      />

      <FloatingSettings />
      <SpeedInsights />
      <Analytics />
      <GoogleAnalytics gaId="G-3Y3LMERW26" />
    </>
  );
}
