'use client';

import React, { useState, useEffect } from 'react';

function CommentListAdmin({ styles }) {
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshToggle, setRefreshToggle] = useState(0);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    const fetchComments = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await fetch('/api/comments/all');
        const data = await res.json().catch(() => ({}));

        if (!res.ok) {
          throw new Error(
            data.error || `Gagal mengambil data komentar (Status: ${res.status})`
          );
        }

        if (!active) return;
        if (Array.isArray(data)) {
          setComments(data);
        } else if (Array.isArray(data.data)) {
          setComments(data.data);
        } else {
          setComments([]);
        }
      } catch (err) {
        console.error('Error loading comments:', err);
        if (active) setError(err.message);
      } finally {
        if (active) setLoading(false);
      }
    };
    fetchComments();
    return () => {
      active = false;
    };
  }, [refreshToggle]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Hapus komentar dari "${name}"? Tindakan ini permanen.`)) {
      return;
    }

    try {
      const res = await fetch(`/api/comments/${id}`, { method: 'DELETE' });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) throw new Error(data.error || 'Gagal menghapus komentar');

      alert('Komentar berhasil dihapus.');
      setRefreshToggle((prev) => prev + 1);
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className={styles.listContainer}>
      {error && <p className={styles.error}>{error}</p>}

      <div className={styles.listToolbar}>
        <div className={styles.toolbarGroup}>
          <span className={styles.paginationInfo}>
            Menampilkan maksimal 100 komentar terbaru ({comments.length} termuat)
          </span>
        </div>
        <button
          type="button"
          onClick={() => setRefreshToggle((p) => p + 1)}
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
              <th style={{ width: '130px' }}>Tanggal</th>
              <th style={{ width: '140px' }}>Nama</th>
              <th>Isi Komentar</th>
              <th style={{ width: '160px' }}>Lokasi (Slug)</th>
              <th style={{ width: '90px' }}>Aksi</th>
            </tr>
          </thead>
          <tbody>
            {loading && comments.length === 0 ? (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                  Memuat komentar...
                </td>
              </tr>
            ) : comments.length > 0 ? (
              comments.map((c) => (
                <tr key={c._id}>
                  <td style={{ fontSize: '0.84rem' }}>
                    {new Date(c.createdAt).toLocaleDateString('id-ID')}
                    <br />
                    {new Date(c.createdAt).toLocaleTimeString('id-ID')}
                  </td>
                  <td style={{ fontWeight: 'bold' }}>{c.name}</td>
                  <td>{c.content}</td>
                  <td style={{ fontSize: '0.82rem', opacity: 0.78 }}>
                    {c.novelSlug}
                    <br />/ {c.chapterSlug}
                  </td>
                  <td>
                    <button
                      type="button"
                      onClick={() => handleDelete(c._id, c.name)}
                      className={styles.btnDanger}
                    >
                      Hapus
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="5" style={{ textAlign: 'center', padding: '20px' }}>
                  Belum ada komentar masuk.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default CommentListAdmin;
