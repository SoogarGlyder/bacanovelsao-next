'use client';

import React, { useState, useEffect, useCallback } from 'react';

const PAGE_LIMIT = 20;

function ChapterListAdmin({ onEditChapter, refreshToggle, styles }) {
  const [chapters, setChapters] = useState([]);
  const [novels, setNovels] = useState([]);
  const [selectedNovel, setSelectedNovel] = useState('');
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'createdAt',
    direction: 'desc',
  });
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({
    total: 0,
    page: 1,
    limit: PAGE_LIMIT,
    totalPages: 1,
  });

  const [loading, setLoading] = useState(true);
  const [loadingEditId, setLoadingEditId] = useState(null);
  const [error, setError] = useState(null);
  const [localRefresh, setLocalRefresh] = useState(0);

  // Debounce input pencarian agar tidak spam request saat mengetik
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  // Ambil daftar novel untuk dropdown filter
  useEffect(() => {
    let active = true;
    const fetchNovels = async () => {
      try {
        const res = await fetch('/api/novels');
        if (!res.ok) return;
        const data = await res.json();
        const list = Array.isArray(data) ? data : data.data || [];
        if (active) setNovels(list);
      } catch (err) {
        console.error('Gagal memuat daftar novel untuk filter:', err);
      }
    };
    fetchNovels();
    return () => {
      active = false;
    };
  }, [refreshToggle]);

  const fetchChapters = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_LIMIT),
        sortBy: sortConfig.key,
        sortDir: sortConfig.direction,
      });

      if (selectedNovel) params.set('novel', selectedNovel);
      if (debouncedSearch) params.set('search', debouncedSearch);

      const res = await fetch(`/api/chapters?${params.toString()}`);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || `Gagal mengambil data chapter (HTTP ${res.status})`);
      }

      if (Array.isArray(data)) {
        setChapters(data);
        setMeta({
          total: data.length,
          page: 1,
          limit: PAGE_LIMIT,
          totalPages: 1,
        });
      } else if (Array.isArray(data.data)) {
        setChapters(data.data);
        setMeta(
          data.meta || {
            total: data.data.length,
            page,
            limit: PAGE_LIMIT,
            totalPages: 1,
          }
        );
      } else {
        setChapters([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, selectedNovel, debouncedSearch, sortConfig]);

  useEffect(() => {
    fetchChapters();
  }, [fetchChapters, refreshToggle, localRefresh]);

  const handleEditClick = async (chapterId) => {
    setLoadingEditId(chapterId);
    setError(null);
    try {
      const res = await fetch(`/api/chapters/${chapterId}`);
      const fullChapter = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(fullChapter.error || 'Gagal mengambil detail lengkap chapter.');
      }

      const chapterPayload = fullChapter.data || fullChapter;
      onEditChapter(chapterPayload);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingEditId(null);
    }
  };

  const handleDelete = async (chapterId, title) => {
    if (!window.confirm(`Hapus chapter "${title}"?`)) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/chapters/${chapterId}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(data.error || 'Gagal menghapus chapter');
      }

      setLocalRefresh((prev) => prev + 1);
      alert('Chapter berhasil dihapus.');
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const requestSort = (key) => {
    setSortConfig((prev) => {
      if (prev.key === key) {
        return { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' };
      }
      return { key, direction: 'asc' };
    });
    setPage(1);
  };

  const getSortIcon = (name) => {
    if (sortConfig.key !== name) return '↕';
    return sortConfig.direction === 'asc' ? '↑' : '↓';
  };

  return (
    <div className={styles.listContainer}>
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.listToolbar}>
        <div className={styles.toolbarGroup}>
          <select
            aria-label="Filter berdasarkan Novel Induk"
            value={selectedNovel}
            onChange={(e) => {
              setSelectedNovel(e.target.value);
              setPage(1);
            }}
            className={styles.filterSelect}
          >
            <option value="">Semua Novel Induk</option>
            {novels.map((novel) => (
              <option key={novel._id} value={novel._id}>
                {novel.title}
              </option>
            ))}
          </select>

          <input
            type="text"
            placeholder="Cari judul, slug, atau nomor chapter..."
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            className={styles.searchInput}
          />
        </div>

        <button
          type="button"
          onClick={() => setLocalRefresh((prev) => prev + 1)}
          disabled={loading}
          className={styles.refreshBtn}
        >
          {loading ? 'Memuat...' : 'Refresh'}
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.novelTable}>
          <thead>
            <tr>
              <th
                onClick={() => requestSort('chapter_number')}
                style={{ cursor: 'pointer', width: '75px' }}
              >
                No {getSortIcon('chapter_number')}
              </th>
              <th
                onClick={() => requestSort('title')}
                style={{ cursor: 'pointer' }}
              >
                Judul Chapter {getSortIcon('title')}
              </th>
              <th>Novel Induk</th>
              <th
                onClick={() => requestSort('chapter_slug')}
                style={{ cursor: 'pointer' }}
              >
                Slug {getSortIcon('chapter_slug')}
              </th>
              <th style={{ width: '140px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading && chapters.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                  Memuat data chapter...
                </td>
              </tr>
            ) : chapters.length > 0 ? (
              chapters.map((chapter) => (
                <tr key={chapter._id}>
                  <td>{chapter.chapter_number}</td>
                  <td>{chapter.title}</td>
                  <td>
                    {chapter.novel?.title || (
                      <span style={{ color: '#e5484d' }}>N/A</span>
                    )}
                  </td>
                  <td>
                    <code>{chapter.chapter_slug}</code>
                  </td>
                  <td>
                    <div className={styles.actionCell}>
                      <button
                        type="button"
                        onClick={() => handleEditClick(chapter._id)}
                        disabled={loadingEditId === chapter._id}
                        className={styles.btnEdit}
                      >
                        {loadingEditId === chapter._id ? 'Memuat...' : 'Edit'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(chapter._id, chapter.title)}
                        disabled={loading}
                        className={styles.btnDanger}
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                  Tidak ada data chapter yang cocok.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.paginationBar}>
        <span className={styles.paginationInfo}>
          Total: <strong>{meta.total}</strong> chapter • Halaman{' '}
          <strong>{meta.page}</strong> dari <strong>{meta.totalPages}</strong>
        </span>
        <div className={styles.paginationControls}>
          <button
            type="button"
            className={styles.pageBtn}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={loading || meta.page <= 1}
          >
            ← Sebelumnya
          </button>
          <button
            type="button"
            className={styles.pageBtn}
            onClick={() => setPage((p) => Math.min(meta.totalPages, p + 1))}
            disabled={loading || meta.page >= meta.totalPages}
          >
            Berikutnya →
          </button>
        </div>
      </div>
    </div>
  );
}

export default ChapterListAdmin;
