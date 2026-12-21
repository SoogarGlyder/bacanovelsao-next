'use client';

import React, { useState, useEffect, useCallback } from 'react';
import styles from './CommentSection.module.css';

export default function CommentSection({ novelSlug, chapterSlug }) {
  const [comments, setComments] = useState([]);
  const [formData, setFormData] = useState({ name: '', content: '' });
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  const fetchComments = useCallback(async () => {
    if (!chapterSlug) return;

    try {
      const params = new URLSearchParams();
      if (novelSlug) {
        params.set('novelSlug', novelSlug);
      }
      params.set('chapterSlug', chapterSlug);

      const res = await fetch(`/api/comments?${params.toString()}`);
      const result = await res.json().catch(() => ({}));
      if (res.ok && result.success) {
        setComments(result.data || []);
      }
    } catch (err) {
      console.error('Gagal mengambil komentar:', err);
    } finally {
      setLoading(false);
    }
  }, [novelSlug, chapterSlug]);

  useEffect(() => {
    if (chapterSlug) {
      setLoading(true);
      fetchComments();
    }
  }, [chapterSlug, fetchComments]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.content.trim()) {
      setError('Nama dan komentar tidak boleh kosong.');
      return;
    }

    setSubmitting(true);
    setError('');

    try {
      const res = await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          novelSlug,
          chapterSlug,
          name: formData.name,
          content: formData.content,
        }),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Gagal mengirim komentar.');
      }

      setFormData({ name: '', content: '' });
      await fetchComments();
      alert('Komentar berhasil dikirim!');
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>Komentar ({comments.length})</h3>

      <form onSubmit={handleSubmit} className={styles.form}>
        <div className={styles.inputGroup}>
          <input
            type="text"
            placeholder="Nama Kamu (Wajib)"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className={styles.input}
            required
            maxLength={50}
            disabled={submitting}
          />
        </div>
        <div className={styles.inputGroup}>
          <textarea
            placeholder="Tulis komentar..."
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className={styles.textarea}
            required
            maxLength={1000}
            disabled={submitting}
          />
        </div>

        <button 
          type="submit" 
          className={styles.button} 
          disabled={submitting || !formData.name || !formData.content}
        >
          {submitting ? 'Mengirim...' : 'Kirim Komentar'}
        </button>

        {error && <p className={styles.message} style={{color: 'red', marginTop: '10px'}}>{error}</p>}
      </form>

      <div className={styles.list}>
        {loading ? (
          <p>Memuat komentar...</p>
        ) : comments.length === 0 ? (
          <p style={{ opacity: 0.6 }}>Belum ada komentar. Jadilah yang pertama!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment._id} className={styles.item}>
              <div className={styles.header}>
                <span className={styles.author}>{comment.name}</span>
                <span className={styles.date}>
                  {new Date(comment.createdAt).toLocaleDateString('id-ID', {
                    day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute:'2-digit'
                  })}
                </span>
              </div>
              <p className={styles.content}>{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </div>
  );
}