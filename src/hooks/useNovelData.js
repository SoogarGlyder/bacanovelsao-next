'use client';

import { useState, useEffect } from 'react';

export function useNovelList(serie) {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!serie) return;

    let active = true;
    const fetchNovels = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(
          `/api/novels?serie=${encodeURIComponent(serie)}`
        );
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.success) {
          throw new Error(result.error || 'Gagal mengambil data novel');
        }
        if (active) {
          setNovels(result.data || []);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    fetchNovels();
    return () => {
      active = false;
    };
  }, [serie]);

  return { novels, loading, error };
}
