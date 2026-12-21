'use client';

import React, { useState, useEffect, useMemo } from 'react';
import RichContentRenderer from '@/components/RichContentRenderer';
import { sanitizeContent } from '@/lib/sanitizeContent';
import { NOVEL_SERIES, DEFAULT_SERIE_ID } from '@/constants/series';
import { slugify } from '@/utils/slugify';

const initialFormState = {
  title: '',
  serie: DEFAULT_SERIE_ID,
  synopsis: '',
  cover_image: '',
  novel_slug: '',
  affiliate_title: '',
  affiliate_link: '',
  affiliate_image: '',
};

function NovelForm({ novelToEdit, onSaveSuccess, onCancelEdit, styles }) {
  const [formData, setFormData] = useState(initialFormState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [editorTab, setEditorTab] = useState('edit');
  const [isSlugManual, setIsSlugManual] = useState(false);

  const isEditing = !!novelToEdit;

  useEffect(() => {
    if (novelToEdit) {
      setFormData({
        title: novelToEdit.title || '',
        serie: novelToEdit.serie || DEFAULT_SERIE_ID,
        synopsis: novelToEdit.synopsis || '',
        cover_image: novelToEdit.cover_image || '',
        novel_slug: novelToEdit.novel_slug || '',
        affiliate_title: novelToEdit.affiliate_title || '',
        affiliate_link: novelToEdit.affiliate_link || '',
        affiliate_image: novelToEdit.affiliate_image || '',
        _id: novelToEdit._id,
      });
      setIsSlugManual(true);
      setEditorTab('edit');
      setError(null);
      setSuccess(null);
    } else {
      setFormData(initialFormState);
      setIsSlugManual(false);
      setEditorTab('edit');
    }
  }, [novelToEdit]);

  const sanitizedPreview = useMemo(() => {
    if (editorTab !== 'preview') return '';
    return sanitizeContent(formData.synopsis);
  }, [editorTab, formData.synopsis]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'title') {
      setFormData((prev) => ({
        ...prev,
        title: value,
        novel_slug: !isEditing && !isSlugManual ? slugify(value) : prev.novel_slug,
      }));
      return;
    }

    if (name === 'novel_slug') {
      setIsSlugManual(value.trim().length > 0);
      setFormData((prev) => ({ ...prev, novel_slug: value }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCancel = () => {
    setError(null);
    setSuccess(null);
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
    setError(null);
    setSuccess(null);

    const method = isEditing ? 'PUT' : 'POST';
    const url = isEditing ? `/api/novels/${formData._id}` : '/api/novels';

    const payload = {
      ...formData,
      novel_slug: slugify(formData.novel_slug || formData.title),
    };

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Gagal menyimpan novel');
      }

      setSuccess(`Novel berhasil di${isEditing ? 'perbarui' : 'buat'}!`);

      if (!isEditing) {
        setFormData(initialFormState);
        setIsSlugManual(false);
      }
      setEditorTab('edit');

      if (onSaveSuccess) {
        onSaveSuccess();
      }
    } catch (err) {
      console.error(err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.novelForm}>
      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}

      <label htmlFor="novel-title">Judul Novel</label>
      <input
        id="novel-title"
        name="title"
        type="text"
        value={formData.title}
        onChange={handleChange}
        required
        placeholder="Contoh: Sword Art Online Vol 1"
      />

      <div className={styles.formRow}>
        <div className={styles.formCol}>
          <label htmlFor="novel-serie">Seri</label>
          <select
            id="novel-serie"
            name="serie"
            value={formData.serie}
            onChange={handleChange}
            required
          >
            {NOVEL_SERIES.map((option) => (
              <option key={option.id} value={option.id}>
                {option.name}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.formCol}>
          <label htmlFor="novel_slug">Slug URL (Unik)</label>
          <input
            id="novel_slug"
            name="novel_slug"
            type="text"
            value={formData.novel_slug}
            onChange={handleChange}
            required
            placeholder="contoh: sao-vol-1-aincrad"
          />
          <small className={styles.fieldHint}>
            Auto-suggest dari judul saat buat baru; tetap bebas diubah manual.
          </small>
        </div>
      </div>

      <label htmlFor="cover_image">URL Cover Image</label>
      <input
        id="cover_image"
        name="cover_image"
        type="text"
        value={formData.cover_image}
        onChange={handleChange}
        placeholder="https://..."
      />

      <div className={styles.editorBlock}>
        <div className={styles.editorHeader}>
          <label htmlFor="synopsis">Sinopsis (HTML Mentah)</label>
          <div className={styles.editorTabs} role="tablist" aria-label="Mode editor sinopsis novel">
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
          <textarea
            id="synopsis"
            name="synopsis"
            value={formData.synopsis}
            onChange={handleChange}
            rows={7}
            className={styles.htmlTextarea}
            placeholder="Tulis sinopsis novel (HTML diperbolehkan)..."
            spellCheck="false"
            data-gramm="false"
            data-gramm_editor="false"
            data-enable-grammarly="false"
          />
        ) : (
          <div className={styles.previewBox}>
            <div className={styles.previewNotice}>
              Pratinjau non-destruktif sinopsis. Teks HTML mentah Anda tidak dimodifikasi.
            </div>
            {formData.synopsis.trim() ? (
              <div className={styles.previewContent}>
                <RichContentRenderer
                  content={sanitizedPreview}
                  isSanitized={true}
                  defaultImageAlt={formData.title || 'Ilustrasi Novel'}
                  imageContainerClassName={styles.previewImageContainer}
                  imageWrapperClassName={styles.previewImageWrapper}
                  enableMath={true}
                />
              </div>
            ) : (
              <p className={styles.previewEmpty}>
                Belum ada sinopsis untuk dipratinjau.
              </p>
            )}
          </div>
        )}
      </div>

      <div className={styles.affiliateBox}>
        <h4 className={styles.affiliateTitle}>Data Afiliasi (Opsional)</h4>

        <label htmlFor="affiliate_title" style={{ fontSize: '0.88rem' }}>
          Judul Produk Afiliasi
        </label>
        <input
          id="affiliate_title"
          name="affiliate_title"
          type="text"
          value={formData.affiliate_title}
          onChange={handleChange}
          placeholder="Contoh: Light Novel SAO Vol 1 Fisik"
        />

        <label htmlFor="affiliate_link" style={{ fontSize: '0.88rem' }}>
          Link Afiliasi (Shopee/Tokopedia)
        </label>
        <input
          id="affiliate_link"
          name="affiliate_link"
          type="text"
          value={formData.affiliate_link}
          onChange={handleChange}
          placeholder="https://s.shopee.co.id/..."
        />

        <label htmlFor="affiliate_image" style={{ fontSize: '0.88rem' }}>
          URL Gambar Produk
        </label>
        <input
          id="affiliate_image"
          name="affiliate_image"
          type="text"
          value={formData.affiliate_image}
          onChange={handleChange}
          placeholder="URL gambar produk..."
        />
      </div>

      <div className={styles.formActions}>
        <button type="submit" disabled={loading} className={styles.btnPrimary}>
          {loading ? 'Memproses...' : isEditing ? 'Update Novel' : 'Simpan Novel'}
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
  );
}

export default NovelForm;
