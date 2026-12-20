'use client';

import { useState, useEffect } from 'react';

export function useNovelList(serie) {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchNovels = async () => {
      if (!serie) return; 

      setLoading(true);
      setError(null);
      try {
        const response = await fetch(`/api/novels?serie=${serie}`);
        if (!response.ok) throw new Error('Gagal mengambil data novel');
        const data = await response.json();
        setNovels(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchNovels();
  }, [serie]);

  return { novels, loading, error };
}
