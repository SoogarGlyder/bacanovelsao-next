'use client';

import React, { useState, useEffect, useMemo } from 'react';

function NovelListAdmin({ onEditNovel, refreshToggle: parentRefresh, styles }) {
  const [novels, setNovels] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [localRefresh, setLocalRefresh] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortConfig, setSortConfig] = useState({
    key: 'title',
    direction: 'ascending',
  });

  useEffect(() => {
    let active = true;
    const fetchAllNovels = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch('/api/novels');
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.success) {
          throw new Error(result.error || 'Gagal mengambil data novel.');
        }

        if (active) setNovels(result.data || []);
      } catch (err) {
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchAllNovels();
    return () => {
      active = false;
    };
  }, [parentRefresh, localRefresh]);

  const handleDelete = async (id, title) => {
    if (!window.confirm(`Yakin hapus novel "${title}"? SEMUA CHAPTER JUGA HILANG!`)) {
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`/api/novels/${id}`, { method: 'DELETE' });
      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Gagal hapus novel.');
      }

      setLocalRefresh((prev) => prev + 1);
      alert(`Novel "${title}" berhasil dihapus.`);
    } catch (err) {
      alert(err.message);
    } finally {
      setLoading(false);
    }
  };

  const requestSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };

  const processedNovels = useMemo(() => {
    let items = [...novels];

    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      items = items.filter(
        (item) =>
          (item.title || '').toLowerCase().includes(lowerSearch) ||
          (item.serie || '').toLowerCase().includes(lowerSearch) ||
          (item.novel_slug || '').toLowerCase().includes(lowerSearch)
      );
    }

    if (sortConfig.key) {
      items.sort((a, b) => {
        let valA = a[sortConfig.key] || '';
        let valB = b[sortConfig.key] || '';

        if (sortConfig.key === 'last_updated' || sortConfig.key === 'createdAt') {
          valA = new Date(valA).getTime();
          valB = new Date(valB).getTime();
        }

        if (valA < valB) return sortConfig.direction === 'ascending' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'ascending' ? 1 : -1;
        return 0;
      });
    }
    return items;
  }, [novels, searchTerm, sortConfig]);

  const getSortIcon = (name) => {
    if (sortConfig.key !== name) return '↕';
    return sortConfig.direction === 'ascending' ? '↑' : '↓';
  };

  return (
    <div className={styles.listContainer}>
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.listToolbar}>
        <div className={styles.toolbarGroup}>
          <input
            type="text"
            placeholder="Cari judul, seri, atau slug novel..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className={styles.searchInput}
          />
        </div>
        <button
          type="button"
          onClick={() => setLocalRefresh((prev) => prev + 1)}
          disabled={loading}
          className={styles.refreshBtn}
        >
          {loading ? 'Memuat...' : 'Refresh Data'}
        </button>
      </div>

      <div className={styles.tableWrapper}>
        <table className={styles.novelTable}>
          <thead>
            <tr>
              <th onClick={() => requestSort('title')} style={{ cursor: 'pointer' }}>
                Judul {getSortIcon('title')}
              </th>
              <th onClick={() => requestSort('serie')} style={{ cursor: 'pointer' }}>
                Seri {getSortIcon('serie')}
              </th>
              <th onClick={() => requestSort('novel_slug')} style={{ cursor: 'pointer' }}>
                Slug {getSortIcon('novel_slug')}
              </th>
              <th style={{ width: '135px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading && novels.length === 0 ? (
              <tr>
                <td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>
                  Memuat data novel...
                </td>
              </tr>
            ) : processedNovels.length > 0 ? (
              processedNovels.map((novel) => (
                <tr key={novel._id}>
                  <td>{novel.title}</td>
                  <td>{novel.serie}</td>
                  <td>
                    <code>{novel.novel_slug}</code>
                  </td>
                  <td>
                    <div className={styles.actionCell}>
                      <button
                        type="button"
                        onClick={() => onEditNovel(novel)}
                        className={styles.btnEdit}
                      >
                        Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(novel._id, novel.title)}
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
                <td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>
                  Tidak ada data ditemukan.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default NovelListAdmin;
