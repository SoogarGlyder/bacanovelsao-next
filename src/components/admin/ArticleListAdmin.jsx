'use client';

import React, { useState, useEffect, useCallback } from 'react';

const PAGE_LIMIT = 15;

export default function ArticleListAdmin({ onEditArticle, styles, refreshToggle }) {
  const [articles, setArticles] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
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

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchInput.trim());
      setPage(1);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchInput]);

  const fetchArticles = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        page: String(page),
        limit: String(PAGE_LIMIT),
      });
      if (debouncedSearch) params.set('search', debouncedSearch);

      const res = await fetch(`/api/articles?${params.toString()}`);
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.error || `Gagal mengambil artikel (HTTP ${res.status})`);
      }

      if (Array.isArray(data)) {
        setArticles(data);
        setMeta({
          total: data.length,
          page: 1,
          limit: PAGE_LIMIT,
          totalPages: 1,
        });
      } else if (Array.isArray(data.data)) {
        setArticles(data.data);
        setMeta(
          data.meta || {
            total: data.data.length,
            page,
            limit: PAGE_LIMIT,
            totalPages: 1,
          }
        );
      } else if (Array.isArray(data.articles)) {
        setArticles(data.articles);
      } else {
        setArticles([]);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles, refreshToggle, localRefresh]);

  const handleEditClick = async (articleId) => {
    setLoadingEditId(articleId);
    setError(null);
    try {
      const res = await fetch(`/api/articles/${articleId}`);
      const fullArticle = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(fullArticle.error || 'Gagal mengambil detail lengkap artikel.');
      }

      const articlePayload = fullArticle.data || fullArticle.article || fullArticle;
      onEditArticle(articlePayload);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingEditId(null);
    }
  };

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Yakin ingin menghapus artikel "${title}"?`)) return;

    try {
      const res = await fetch(`/api/articles/${id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        alert('Artikel berhasil dihapus.');
        setLocalRefresh((prev) => prev + 1);
      } else {
        alert(data.error || 'Gagal menghapus artikel.');
      }
    } catch (err) {
      alert('Error: ' + err.message);
    }
  };

  return (
    <div className={styles.listContainer}>
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.listToolbar}>
        <div className={styles.toolbarGroup}>
          <input
            type="text"
            placeholder="Cari judul, slug, atau tag artikel..."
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
              <th>Judul & Slug</th>
              <th style={{ width: '150px' }}>Tanggal</th>
              <th style={{ width: '145px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading && articles.length === 0 ? (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center', padding: '20px' }}>
                  Memuat data artikel...
                </td>
              </tr>
            ) : articles.length === 0 ? (
              <tr>
                <td colSpan="3" style={{ textAlign: 'center', padding: '20px' }}>
                  Tidak ada artikel yang cocok.
                </td>
              </tr>
            ) : (
              articles.map((art) => (
                <tr key={art._id}>
                  <td>
                    <strong>{art.title}</strong>
                    <br />
                    <small style={{ opacity: 0.72 }}>/{art.slug}</small>
                    {art.tags && art.tags.length > 0 && (
                      <>
                        <br />
                        <small style={{ color: 'var(--primary)' }}>
                          Tags:{' '}
                          {Array.isArray(art.tags) ? art.tags.join(', ') : art.tags}
                        </small>
                      </>
                    )}
                  </td>
                  <td>{art.date}</td>
                  <td>
                    <div className={styles.actionCell}>
                      <button
                        type="button"
                        onClick={() => handleEditClick(art._id)}
                        disabled={loadingEditId === art._id}
                        className={styles.btnEdit}
                      >
                        {loadingEditId === art._id ? 'Memuat...' : 'Edit'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(art._id, art.title)}
                        disabled={loading}
                        className={styles.btnDanger}
                      >
                        Hapus
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className={styles.paginationBar}>
        <span className={styles.paginationInfo}>
          Total: <strong>{meta.total}</strong> artikel • Halaman{' '}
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
