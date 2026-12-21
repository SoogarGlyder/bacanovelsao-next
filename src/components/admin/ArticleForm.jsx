'use client';

import React, { useState, useEffect, useMemo } from 'react';
import RichContentRenderer from '@/components/RichContentRenderer';
import { sanitizeContent } from '@/lib/sanitizeContent';
import { slugify } from '@/utils/slugify';

function createInitialArticleState() {
  return {
    title: '',
    slug: '',
    subtitle: '',
    author: 'Admin',
    date: new Date().toLocaleDateString('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }),
    image: '',
    tags: '',
    excerpt: '',
    content: '',
    affiliate_title: '',
    affiliate_link: '',
    affiliate_image: '',
  };
}

export default function ArticleForm({
  articleToEdit,
  onSaveSuccess,
  onCancelEdit,
  styles,
}) {
  const [formData, setFormData] = useState(createInitialArticleState);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);
  const [editorTab, setEditorTab] = useState('edit');
  const [isSlugManual, setIsSlugManual] = useState(false);

  const isEditing = !!articleToEdit;

  useEffect(() => {
    if (articleToEdit) {
      setFormData({
        title: articleToEdit.title || '',
        slug: articleToEdit.slug || '',
        subtitle: articleToEdit.subtitle || '',
        author: articleToEdit.author || 'Admin',
        date: articleToEdit.date || '',
        image: articleToEdit.image || '',
        tags: Array.isArray(articleToEdit.tags)
          ? articleToEdit.tags.join(', ')
          : articleToEdit.tags || '',
        excerpt: articleToEdit.excerpt || '',
        content: articleToEdit.content || '',
        affiliate_title: articleToEdit.affiliate_title || '',
        affiliate_link: articleToEdit.affiliate_link || '',
        affiliate_image: articleToEdit.affiliate_image || '',
      });
      setIsSlugManual(true);
      setEditorTab('edit');
      setMessage(null);
    } else {
      setFormData(createInitialArticleState());
      setIsSlugManual(false);
      setEditorTab('edit');
    }
  }, [articleToEdit]);

  const sanitizedPreview = useMemo(() => {
    if (editorTab !== 'preview') return '';
    return sanitizeContent(formData.content);
  }, [editorTab, formData.content]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'title') {
      setFormData((prev) => ({
        ...prev,
        title: value,
        slug: !isEditing && !isSlugManual ? slugify(value) : prev.slug,
      }));
    } else if (name === 'slug') {
      setIsSlugManual(value.trim().length > 0);
      setFormData((prev) => ({ ...prev, slug: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  // Mencegah form ke-submit otomatis kalau kepencet 'Enter' di input teks
  const preventEnterSubmit = (e) => {
    if (e.key === 'Enter' && e.target.tagName !== 'TEXTAREA') {
      e.preventDefault();
    }
  };

  const handleCancel = () => {
    setMessage(null);
    setEditorTab('edit');
    setIsSlugManual(false);
    if (onCancelEdit) {
      onCancelEdit();
    } else if (onSaveSuccess) {
      onSaveSuccess();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const payload = {
      ...formData,
      slug: slugify(formData.slug || formData.title),
      tags: formData.tags
        .split(',')
        .map((tag) => tag.trim())
        .filter(Boolean),
    };

    try {
      const url = isEditing ? `/api/articles/${articleToEdit._id}` : '/api/articles';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json().catch(() => ({}));

      if (res.ok && result.success) {
        setMessage({
          type: 'success',
          text: isEditing
            ? 'Artikel berhasil diperbarui!'
            : 'Artikel berhasil dibuat!',
        });

        if (!isEditing) {
          setFormData(createInitialArticleState());
          setIsSlugManual(false);
        }
        setEditorTab('edit');

        if (onSaveSuccess) onSaveSuccess();
      } else {
        setMessage({
          type: 'error',
          text: result.error || 'Gagal menyimpan artikel.',
        });
      }
    } catch {
      setMessage({ type: 'error', text: 'Terjadi kesalahan jaringan.' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.novelForm}>
      {message && (
        <div className={message.type === 'error' ? styles.error : styles.success}>
          {message.text}
        </div>
      )}

      <form onSubmit={handleSubmit} onKeyDown={preventEnterSubmit}>
        <label htmlFor="article-title">Judul Artikel</label>
        <input
          id="article-title"
          type="text"
          name="title"
          required
          value={formData.title}
          onChange={handleChange}
        />

        <label htmlFor="article-slug">Slug (URL Unik)</label>
        <input
          id="article-slug"
          type="text"
          name="slug"
          required
          value={formData.slug}
          onChange={handleChange}
        />

        <label htmlFor="article-subtitle">Sub Judul (Opsional)</label>
        <input
          id="article-subtitle"
          type="text"
          name="subtitle"
          value={formData.subtitle}
          onChange={handleChange}
          placeholder="Contoh: Analisis Mendalam Floor 75"
        />

        <div className={styles.formRow}>
          <div className={styles.formCol}>
            <label htmlFor="article-author">Penulis</label>
            <input
              id="article-author"
              type="text"
              name="author"
              value={formData.author}
              onChange={handleChange}
            />
          </div>
          <div className={styles.formCol}>
            <label htmlFor="article-date">Tanggal</label>
            <input
              id="article-date"
              type="text"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>
        </div>

        <label htmlFor="article-image">URL Gambar (Copy dari Postimages)</label>
        <input
          id="article-image"
          type="text"
          name="image"
          value={formData.image}
          onChange={handleChange}
          placeholder="https://i.postimg.cc/..../gambar.jpg"
        />
        {formData.image && (
          <div style={{ margin: '8px 0 12px' }}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={formData.image}
              alt="Preview Cover Artikel"
              style={{ maxHeight: '100px', maxWidth: '100%', borderRadius: '6px' }}
            />
          </div>
        )}

        <label htmlFor="article-tags">Tags (Pisahkan dengan koma)</label>
        <input
          id="article-tags"
          type="text"
          name="tags"
          value={formData.tags}
          onChange={handleChange}
          placeholder="Anime, SAO, Review"
        />

        <label htmlFor="article-excerpt">Excerpt (Ringkasan Singkat)</label>
        <textarea
          id="article-excerpt"
          name="excerpt"
          rows={3}
          required
          value={formData.excerpt}
          onChange={handleChange}
          spellCheck="false"
        />

        <div className={styles.editorBlock}>
          <div className={styles.editorHeader}>
            <label htmlFor="article-content">Konten Artikel (HTML Mentah)</label>
            <div className={styles.editorTabs} role="tablist" aria-label="Mode editor konten artikel">
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === 'edit'}
                className={`${styles.editorTabBtn} ${
                  editorTab === 'edit' ? styles.editorTabBtnActive : ''
                }`}
                onClick={() => setEditorTab('edit')}
              >
                Edit HTML
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={editorTab === 'preview'}
                className={`${styles.editorTabBtn} ${
                  editorTab === 'preview' ? styles.editorTabBtnActive : ''
                }`}
                onClick={() => setEditorTab('preview')}
              >
                Live Preview
              </button>
            </div>
          </div>

          {editorTab === 'edit' ? (
            <>
              <small className={styles.fieldHint} style={{ marginTop: 0 }}>
                Tips: Gunakan class <code>math-inline</code> / <code>math-block</code> dengan atribut <code>data-math</code> untuk rumus KaTeX.
              </small>
              <textarea
                id="article-content"
                name="content"
                rows={16}
                required
                value={formData.content}
                onChange={handleChange}
                className={styles.htmlTextarea}
                spellCheck="false"
                data-gramm="false"
                data-gramm_editor="false"
                data-enable-grammarly="false"
              />
            </>
          ) : (
            <div className={styles.previewBox}>
              <div className={styles.previewNotice}>
                Pratinjau non-destruktif termasuk rumus KaTeX & gambar. Kode HTML mentah Anda tetap utuh.
              </div>
              {formData.content.trim() ? (
                <div className={styles.previewContent}>
                  <RichContentRenderer
                    content={sanitizedPreview}
                    isSanitized={true}
                    defaultImageAlt={formData.title || 'Ilustrasi Artikel'}
                    imageContainerClassName={styles.previewImageContainer}
                    imageWrapperClassName={styles.previewImageWrapper}
                    enableMath={true}
                    enableHeadingIds={true}
                  />
                </div>
              ) : (
                <p className={styles.previewEmpty}>
                  Belum ada konten artikel untuk dipratinjau.
                </p>
              )}
            </div>
          )}
        </div>

        <div className={styles.affiliateBox}>
          <h4 className={styles.affiliateTitle}>Data Afiliasi (Opsional)</h4>

          <label htmlFor="article-aff-title" style={{ fontSize: '0.88rem' }}>
            Judul Produk Afiliasi
          </label>
          <input
            id="article-aff-title"
            name="affiliate_title"
            type="text"
            value={formData.affiliate_title}
            onChange={handleChange}
            placeholder="Contoh: Beli Figure Kirito Original"
          />

          <label htmlFor="article-aff-link" style={{ fontSize: '0.88rem' }}>
            Link Afiliasi (Shopee/Tokopedia)
          </label>
          <input
            id="article-aff-link"
            name="affiliate_link"
            type="text"
            value={formData.affiliate_link}
            onChange={handleChange}
            placeholder="https://s.shopee.co.id/..."
          />

          <label htmlFor="article-aff-img" style={{ fontSize: '0.88rem' }}>
            URL Gambar Produk
          </label>
          <input
            id="article-aff-img"
            name="affiliate_image"
            type="text"
            value={formData.affiliate_image}
            onChange={handleChange}
            placeholder="URL gambar produk..."
          />
        </div>

        <div className={styles.formActions}>
          <button type="submit" disabled={loading} className={styles.btnPrimary}>
            {loading
              ? 'Menyimpan...'
              : isEditing
                ? 'Update Artikel'
                : 'Publish Artikel'}
          </button>
          {isEditing && (
            <button
              type="button"
              onClick={handleCancel}
              className={styles.btnSecondary}
            >
              Batal Edit
            </button>
          )}
        </div>
      </form>
    </div>
  );
}
