'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import RichContentRenderer from '@/components/RichContentRenderer';
import CloudinaryUploadButton from '@/components/admin/CloudinaryUploadButton';
import { sanitizeContent } from '@/lib/sanitizeContent';
import { NOVEL_SERIES, DEFAULT_SERIE_ID } from '@/constants/series';
import { slugify } from '@/utils/slugify';

const IMAGE_CENTER_SNIPPET =
  '<div class="chapter-image-center"><img src="https://res.cloudinary.com/URL-GAMBAR.webp" alt="Ilustrasi Novel" /></div>';

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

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
  const [uploadError, setUploadError] = useState(null);
  const [uploadNotice, setUploadNotice] = useState(null);

  const synopsisRef = useRef(null);
  const selectionRef = useRef(null);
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

  const captureCursorPosition = () => {
    const textarea = synopsisRef.current;
    if (textarea && typeof textarea.selectionStart === 'number') {
      selectionRef.current = {
        start: textarea.selectionStart,
        end: textarea.selectionEnd,
      };
    }
  };

  const insertSynopsisSnippet = (snippet, savedSelection = null) => {
    const textarea = synopsisRef.current;
    const current = formData.synopsis || '';
    const selection =
      savedSelection ||
      (textarea && typeof textarea.selectionStart === 'number'
        ? { start: textarea.selectionStart, end: textarea.selectionEnd }
        : selectionRef.current);

    if (selection && typeof selection.start === 'number') {
      const start = Math.min(selection.start, current.length);
      const end = Math.min(selection.end ?? start, current.length);
      const before = current.slice(0, start);
      const after = current.slice(end);
      const needsLeadingNewline = before.length > 0 && !before.endsWith('\n');
      const needsTrailingNewline = after.length > 0 && !after.startsWith('\n');
      const inserted = `${needsLeadingNewline ? '\n' : ''}${snippet}${
        needsTrailingNewline ? '\n' : ''
      }`;
      const nextValue = `${before}${inserted}${after}`;
      const cursorPos = start + inserted.length;

      selectionRef.current = { start: cursorPos, end: cursorPos };
      setFormData((prev) => ({ ...prev, synopsis: nextValue }));

      requestAnimationFrame(() => {
        if (textarea) {
          textarea.focus();
          textarea.setSelectionRange(cursorPos, cursorPos);
        }
      });
      return;
    }

    const prefix = current.length > 0 && !current.endsWith('\n') ? '\n' : '';
    setFormData((prev) => ({
      ...prev,
      synopsis: `${current}${prefix}${snippet}\n`,
    }));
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

      <label htmlFor="cover_image">URL Cover Image (Cloudinary / URL Eksternal)</label>
      <div className={styles.inputWithAction}>
        <input
          id="cover_image"
          name="cover_image"
          type="text"
          value={formData.cover_image}
          onChange={handleChange}
          placeholder="https://res.cloudinary.com/..."
        />
        <CloudinaryUploadButton
          category="covers"
          publicId={
            formData.novel_slug || formData.title
              ? `${slugify(formData.novel_slug || formData.title)}-cover`
              : ''
          }
          overwrite={true}
          label="Upload Cover"
          className={styles.uploadBtn}
          onUploaded={(uploaded) => {
            setFormData((prev) => ({ ...prev, cover_image: uploaded.url }));
            setUploadError(null);
            setUploadNotice('Cover novel berhasil diunggah ke Cloudinary.');
          }}
          onError={(msg) => {
            setUploadNotice(null);
            setUploadError(msg);
          }}
        />
      </div>
      {uploadError && <div className={styles.uploadErrorInline}>{uploadError}</div>}
      {uploadNotice && <div className={styles.uploadNoticeInline}>{uploadNotice}</div>}
      {formData.cover_image && (
        <div className={styles.coverPreview}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={formData.cover_image} alt="Preview Cover Novel" />
        </div>
      )}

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
          <>
            <div className={styles.snippetBar}>
              <span className={styles.snippetLabel}>Sisip di kursor:</span>
              <CloudinaryUploadButton
                category="covers"
                publicId={(file) => {
                  const base = slugify(formData.novel_slug || formData.title || '');
                  const stem = slugify(file.name.replace(/\.[^.]+$/, ''));
                  return base && stem ? `${base}-${stem}` : stem || base;
                }}
                overwrite={true}
                label="+ Upload Gambar (Cloudinary)"
                className={styles.snippetBtnPrimary}
                onBeforeSelect={captureCursorPosition}
                onUploaded={(uploaded) => {
                  const altText = escapeHtmlAttr(formData.title || 'Ilustrasi Novel');
                  insertSynopsisSnippet(
                    `<div class="chapter-image-center"><img src="${uploaded.url}" alt="${altText}" /></div>`,
                    selectionRef.current
                  );
                  setUploadError(null);
                  setUploadNotice('Gambar sinopsis berhasil diunggah & disisipkan.');
                }}
                onError={(msg) => {
                  setUploadNotice(null);
                  setUploadError(msg);
                }}
              />
              <button
                type="button"
                className={styles.snippetBtn}
                onClick={() => insertSynopsisSnippet(IMAGE_CENTER_SNIPPET)}
              >
                + Gambar Manual
              </button>
            </div>
            <textarea
              ref={synopsisRef}
              id="synopsis"
              name="synopsis"
              value={formData.synopsis}
              onChange={handleChange}
              onSelect={captureCursorPosition}
              onClick={captureCursorPosition}
              onKeyUp={captureCursorPosition}
              onBlur={captureCursorPosition}
              rows={7}
              className={styles.htmlTextarea}
              placeholder="Tulis sinopsis novel (HTML diperbolehkan)..."
              spellCheck="false"
              data-gramm="false"
              data-gramm_editor="false"
              data-enable-grammarly="false"
            />
          </>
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
        <div className={styles.inputWithAction}>
          <input
            id="affiliate_image"
            name="affiliate_image"
            type="text"
            value={formData.affiliate_image}
            onChange={handleChange}
            placeholder="URL gambar produk..."
          />
          <CloudinaryUploadButton
            category="affiliates"
            publicId={
              formData.novel_slug || formData.title
                ? `${slugify(formData.novel_slug || formData.title)}-affiliate`
                : ''
            }
            overwrite={true}
            label="Upload Gambar"
            className={styles.uploadBtn}
            onUploaded={(uploaded) => {
              setFormData((prev) => ({ ...prev, affiliate_image: uploaded.url }));
              setUploadError(null);
              setUploadNotice('Gambar afiliasi berhasil diunggah ke Cloudinary.');
            }}
            onError={(msg) => {
              setUploadNotice(null);
              setUploadError(msg);
            }}
          />
        </div>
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
