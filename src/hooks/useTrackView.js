'use client';

import { useEffect } from 'react';

const inFlightKeys = new Set();

function buildTrackTarget({ type, novelSlug, chapterSlug, chapterId, slug }) {
  if (type === 'novel' && novelSlug) {
    return {
      key: `linkstart:viewed:novel:${novelSlug}`,
      payload: { type: 'novel', novelSlug },
    };
  }

  if (type === 'chapter' && (chapterId || (novelSlug && chapterSlug))) {
    const identity =
      novelSlug && chapterSlug ? `${novelSlug}:${chapterSlug}` : chapterId;
    return {
      key: `linkstart:viewed:chapter:${identity}`,
      payload: {
        type: 'chapter',
        ...(chapterId ? { chapterId } : {}),
        ...(novelSlug ? { novelSlug } : {}),
        ...(chapterSlug ? { chapterSlug } : {}),
      },
    };
  }

  if (type === 'article' && slug) {
    return {
      key: `linkstart:viewed:article:${slug}`,
      payload: { type: 'article', slug },
    };
  }

  return null;
}

export function useTrackView({ type, novelSlug, chapterSlug, chapterId, slug }) {
  useEffect(() => {
    if (typeof window === 'undefined') return;

    const target = buildTrackTarget({
      type,
      novelSlug,
      chapterSlug,
      chapterId,
      slug,
    });

    if (!target) return;

    const { key, payload } = target;

    if (inFlightKeys.has(key)) return;

    try {
      if (window.sessionStorage.getItem(key) === '1') {
        return;
      }
      window.sessionStorage.setItem(key, '1');
    } catch {
      // sessionStorage might be unavailable in restricted contexts; fall through with inFlightKeys guard
    }

    inFlightKeys.add(key);

    fetch('/api/views', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      keepalive: true,
    })
      .then((res) => {
        if (!res.ok) {
          inFlightKeys.delete(key);
          try {
            window.sessionStorage.removeItem(key);
          } catch {
            // ignore storage cleanup errors
          }
        }
      })
      .catch(() => {
        inFlightKeys.delete(key);
        try {
          window.sessionStorage.removeItem(key);
        } catch {
          // ignore storage cleanup errors
        }
      });
  }, [type, novelSlug, chapterSlug, chapterId, slug]);
}

export default useTrackView;
