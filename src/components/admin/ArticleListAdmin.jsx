'use client';

import React, { useState, useEffect, useCallback } from 'react';

const PAGE_LIMIT = 15;

const STATUS_FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'published', label: 'Tayang' },
  { id: 'draft', label: 'Nonaktif' },
];

export default function ArticleListAdmin({
  onEditArticle,
  onArticleStatusChange,
  styles,
  refreshToggle,
}) {
  const [articles, setArticles] = useState([]);
  const [searchInput, setSearchInput] = useState('');
  const [debouncedSearch, setDebouncedSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({
    total: 0,
    page: 1,
    limit: PAGE_LIMIT,
    totalPages: 1,
    counts: null,
  });

  const [loading, setLoading] = useState(true);
  const [loadingEditId, setLoadingEditId] = useState(null);
  const [togglingIds, setTogglingIds] = useState({});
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
        scope: 'admin',
        status: statusFilter,
        page: String(page),
        limit: String(PAGE_LIMIT),
      });
      if (debouncedSearch) params.set('search', debouncedSearch);

      const res = await fetch(`/api/articles?${params.toString()}`);
      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.success) {
        throw new Error(
          result.error || `Gagal mengambil artikel (HTTP ${res.status})`
        );
      }

      const list = result.data || [];
      setArticles(list);
      setMeta(
        result.meta || {
          total: list.length,
          page,
          limit: PAGE_LIMIT,
          totalPages: 1,
          counts: null,
        }
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [page, debouncedSearch, statusFilter]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles, refreshToggle, localRefresh]);

  const handleStatusFilterChange = (nextStatus) => {
    if (nextStatus === statusFilter) return;
    setStatusFilter(nextStatus);
    setPage(1);
  };

  const handleTogglePublish = async (article) => {
    const articleId = article._id;
    if (!articleId || togglingIds[articleId]) return;

    const previousPublished = article.isPublished !== false;
    const nextPublished = !previousPublished;

    setError(null);
    setTogglingIds((prev) => ({ ...prev, [articleId]: true }));

    // Optimistic UI update
    setArticles((prev) =>
      prev.map((item) =>
        item._id === articleId ? { ...item, isPublished: nextPublished } : item
      )
    );
    setMeta((prev) => {
      if (!prev.counts) return prev;
      const delta = nextPublished ? 1 : -1;
      return {
        ...prev,
        counts: {
          ...prev.counts,
          published: Math.max(0, (prev.counts.published || 0) + delta),
          draft: Math.max(0, (prev.counts.draft || 0) - delta),
        },
      };
    });

    try {
      const res = await fetch(`/api/articles/${articleId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isPublished: nextPublished }),
      });
      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.success) {
        throw new Error(
          result.error || `Gagal mengubah status tayang (HTTP ${res.status})`
        );
      }

      const confirmedPublished =
        result.data?.isPublished !== undefined
          ? result.data.isPublished !== false
          : nextPublished;

      setArticles((prev) =>
        prev.map((item) =>
          item._id === articleId
            ? { ...item, isPublished: confirmedPublished }
            : item
        )
      );

      if (onArticleStatusChange) {
        onArticleStatusChange(articleId, confirmedPublished);
      }

      // Jika sedang berada di tab filter spesifik (Tayang / Nonaktif), segarkan daftar
      if (
        (statusFilter === 'published' && !confirmedPublished) ||
        (statusFilter === 'draft' && confirmedPublished)
      ) {
        if (articles.length === 1 && page > 1) {
          setPage((p) => Math.max(1, p - 1));
        } else {
          setLocalRefresh((prev) => prev + 1);
        }
      }
    } catch (err) {
      // Rollback jika request gagal
      setArticles((prev) =>
        prev.map((item) =>
          item._id === articleId
            ? { ...item, isPublished: previousPublished }
            : item
        )
      );
      setMeta((prev) => {
        if (!prev.counts) return prev;
        const rollbackDelta = previousPublished ? 1 : -1;
        return {
          ...prev,
          counts: {
            ...prev.counts,
            published: Math.max(0, (prev.counts.published || 0) + rollbackDelta),
            draft: Math.max(0, (prev.counts.draft || 0) - rollbackDelta),
          },
        };
      });
      setError(err.message || 'Gagal mengubah status tayang artikel.');
    } finally {
      setTogglingIds((prev) => {
        const next = { ...prev };
        delete next[articleId];
        return next;
      });
    }
  };

  const handleEditClick = async (articleId) => {
    setLoadingEditId(articleId);
    setError(null);
    try {
      const res = await fetch(`/api/articles/${articleId}?scope=admin`);
      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.success) {
        throw new Error(
          result.error || 'Gagal mengambil detail lengkap artikel.'
        );
      }

      onEditArticle(result.data);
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
      const result = await res.json().catch(() => ({}));
      if (res.ok && result.success) {
        alert('Artikel berhasil dihapus.');
        setLocalRefresh((prev) => prev + 1);
      } else {
        alert(result.error || 'Gagal menghapus artikel.');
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
          <div
            className={styles.statusFilterGroup}
            role="group"
            aria-label="Filter status artikel"
          >
            {STATUS_FILTERS.map((filter) => {
              const isActive = statusFilter === filter.id;
              const count =
                meta.counts && typeof meta.counts[filter.id] === 'number'
                  ? meta.counts[filter.id]
                  : null;

              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => handleStatusFilterChange(filter.id)}
                  className={`${styles.statusFilterBtn} ${
                    isActive ? styles.statusFilterBtnActive : ''
                  }`}
                  aria-pressed={isActive}
                >
                  <span>{filter.label}</span>
                  {count !== null && (
                    <span className={styles.statusCountPill}>{count}</span>
                  )}
                </button>
              );
            })}
          </div>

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
              <th style={{ width: '140px' }}>Tanggal</th>
              <th style={{ width: '175px' }}>Status Tayang</th>
              <th style={{ width: '145px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading && articles.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>
                  Memuat data artikel...
                </td>
              </tr>
            ) : articles.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>
                  Tidak ada artikel yang cocok.
                </td>
              </tr>
            ) : (
              articles.map((art) => {
                const isPublished = art.isPublished !== false;
                const isToggling = Boolean(togglingIds[art._id]);

                return (
                  <tr
                    key={art._id}
                    className={!isPublished ? styles.rowDraft : undefined}
                  >
                    <td>
                      <strong>{art.title}</strong>
                      <br />
                      <small style={{ opacity: 0.72 }}>/blog/{art.slug}</small>
                      {art.tags && art.tags.length > 0 && (
                        <>
                          <br />
                          <small style={{ color: 'var(--primary)' }}>
                            Tags:{' '}
                            {Array.isArray(art.tags)
                              ? art.tags.join(', ')
                              : art.tags}
                          </small>
                        </>
                      )}
                    </td>
                    <td>{art.date}</td>
                    <td>
                      <div className={styles.statusCell}>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={isPublished}
                          aria-busy={isToggling}
                          aria-label={
                            isPublished
                              ? `Nonaktifkan artikel ${art.title}`
                              : `Tayangkan artikel ${art.title}`
                          }
                          title={
                            isPublished
                              ? 'Klik untuk menyembunyikan artikel (OFF / Draf)'
                              : 'Klik untuk menayangkan artikel (ON)'
                          }
                          disabled={isToggling}
                          onClick={() => handleTogglePublish(art)}
                          className={`${styles.toggleSwitchBtn} ${
                            isPublished
                              ? styles.toggleSwitchBtnOn
                              : styles.toggleSwitchBtnOff
                          }`}
                        >
                          <span className={styles.toggleSwitchThumb} />
                        </button>
                        <span
                          className={`${styles.statusBadge} ${
                            isPublished
                              ? styles.statusBadgePublished
                              : styles.statusBadgeDraft
                          }`}
                        >
                          {isPublished ? 'Tayang' : 'Nonaktif'}
                        </span>
                      </div>
                      {isToggling && (
                        <div className={styles.statusSavingHint}>
                          Menyimpan...
                        </div>
                      )}
                    </td>
                    <td>
                      <div className={styles.actionCell}>
                        <button
                          type="button"
                          onClick={() => handleEditClick(art._id)}
                          disabled={loadingEditId === art._id || isToggling}
                          className={styles.btnEdit}
                        >
                          {loadingEditId === art._id ? 'Memuat...' : 'Edit'}
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(art._id, art.title)}
                          disabled={loading || isToggling}
                          className={styles.btnDanger}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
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
