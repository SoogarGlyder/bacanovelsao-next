'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import RichContentRenderer from '@/components/RichContentRenderer';
import CloudinaryUploadButton from '@/components/admin/CloudinaryUploadButton';
import { sanitizeContent } from '@/lib/sanitizeContent';
import { slugify } from '@/utils/slugify';

const IMAGE_CENTER_SNIPPET =
  '<div class="chapter-image-center"><img src="https://res.cloudinary.com/URL-GAMBAR.webp" alt="Ilustrasi Artikel" /></div>';

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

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
    isPublished: true,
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
  const [uploadError, setUploadError] = useState(null);
  const [uploadNotice, setUploadNotice] = useState(null);

  const contentTextareaRef = useRef(null);
  const selectionRef = useRef(null);
  const prevArticleToEditRef = useRef(null);
  const isEditing = !!articleToEdit;

  useEffect(() => {
    if (articleToEdit) {
      if (
        articleToEdit._statusOnlySync &&
        prevArticleToEditRef.current &&
        prevArticleToEditRef.current._id === articleToEdit._id
      ) {
        setFormData((prev) => ({
          ...prev,
          isPublished: articleToEdit.isPublished !== false,
        }));
        prevArticleToEditRef.current = articleToEdit;
        return;
      }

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
        isPublished: articleToEdit.isPublished !== false,
      });
      setIsSlugManual(true);
      setEditorTab('edit');
      setMessage(null);
      prevArticleToEditRef.current = articleToEdit;
    } else {
      setFormData(createInitialArticleState());
      setIsSlugManual(false);
      setEditorTab('edit');
      prevArticleToEditRef.current = null;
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

  const captureCursorPosition = () => {
    const textarea = contentTextareaRef.current;
    if (textarea && typeof textarea.selectionStart === 'number') {
      selectionRef.current = {
        start: textarea.selectionStart,
        end: textarea.selectionEnd,
      };
    }
  };

  const insertArticleSnippet = (snippet, savedSelection = null) => {
    const textarea = contentTextareaRef.current;
    const current = formData.content || '';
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
      setFormData((prev) => ({ ...prev, content: nextValue }));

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
      content: `${current}${prefix}${snippet}\n`,
    }));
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
      isPublished: formData.isPublished !== false,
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

        <label htmlFor="article-image">URL Gambar Cover (Cloudinary / URL Eksternal)</label>
        <div className={styles.inputWithAction}>
          <input
            id="article-image"
            type="text"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="https://res.cloudinary.com/..."
          />
          <CloudinaryUploadButton
            category="articles"
            publicId={
              formData.slug || formData.title
                ? `${slugify(formData.slug || formData.title)}-cover`
                : ''
            }
            overwrite={true}
            label="Upload Cover"
            className={styles.uploadBtn}
            onUploaded={(uploaded) => {
              setFormData((prev) => ({ ...prev, image: uploaded.url }));
              setUploadError(null);
              setUploadNotice('Cover artikel berhasil diunggah ke Cloudinary.');
            }}
            onError={(msg) => {
              setUploadNotice(null);
              setUploadError(msg);
            }}
          />
        </div>
        {uploadError && <div className={styles.uploadErrorInline}>{uploadError}</div>}
        {uploadNotice && <div className={styles.uploadNoticeInline}>{uploadNotice}</div>}
        {formData.image && (
          <div className={styles.coverPreview}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={formData.image}
              alt="Preview Cover Artikel"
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
              <div className={styles.snippetBar}>
                <span className={styles.snippetLabel}>Sisip di kursor:</span>
                <CloudinaryUploadButton
                  category="articles"
                  publicId={(file) => {
                    const base = slugify(formData.slug || formData.title || '');
                    const stem = slugify(file.name.replace(/\.[^.]+$/, ''));
                    if (base && stem && !stem.startsWith(base)) {
                      return `${base}-${stem}`;
                    }
                    return stem || base;
                  }}
                  overwrite={true}
                  label="+ Upload Gambar (Cloudinary)"
                  className={styles.snippetBtnPrimary}
                  onBeforeSelect={captureCursorPosition}
                  onUploaded={(uploaded) => {
                    const altText = escapeHtmlAttr(formData.title || 'Ilustrasi Artikel');
                    insertArticleSnippet(
                      `<div class="chapter-image-center"><img src="${uploaded.url}" alt="${altText}" /></div>`,
                      selectionRef.current
                    );
                    setUploadError(null);
                    setUploadNotice('Gambar artikel berhasil diunggah & disisipkan di posisi kursor.');
                  }}
                  onError={(msg) => {
                    setUploadNotice(null);
                    setUploadError(msg);
                  }}
                />
                <button
                  type="button"
                  className={styles.snippetBtn}
                  onClick={() => insertArticleSnippet(IMAGE_CENTER_SNIPPET)}
                >
                  + Gambar Manual
                </button>
              </div>
              <small className={styles.fieldHint} style={{ marginTop: 0 }}>
                Tips: Gunakan class <code>math-inline</code> / <code>math-block</code> dengan atribut <code>data-math</code> untuk rumus KaTeX.
              </small>
              <textarea
                ref={contentTextareaRef}
                id="article-content"
                name="content"
                rows={16}
                required
                value={formData.content}
                onChange={handleChange}
                onSelect={captureCursorPosition}
                onClick={captureCursorPosition}
                onKeyUp={captureCursorPosition}
                onBlur={captureCursorPosition}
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
          <div className={styles.inputWithAction}>
            <input
              id="article-aff-img"
              name="affiliate_image"
              type="text"
              value={formData.affiliate_image}
              onChange={handleChange}
              placeholder="URL gambar produk..."
            />
            <CloudinaryUploadButton
              category="affiliates"
              publicId={
                formData.slug || formData.title
                  ? `${slugify(formData.slug || formData.title)}-affiliate`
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

        <div className={styles.publishControlBox}>
          <div className={styles.publishControlInfo}>
            <div className={styles.publishControlHeader}>
              <span className={styles.publishControlTitle}>
                Status Tayang Artikel
              </span>
              <span
                className={`${styles.statusBadge} ${
                  formData.isPublished
                    ? styles.statusBadgePublished
                    : styles.statusBadgeDraft
                }`}
              >
                {formData.isPublished ? 'Tayang (ON)' : 'Nonaktif / Draf (OFF)'}
              </span>
            </div>
            <p className={styles.publishControlDesc}>
              {formData.isPublished
                ? 'Artikel langsung tampil di halaman /blog, artikel terkait, dan sitemap.xml.'
                : 'Artikel disimpan sebagai draf tersembunyi (pengunjung & Googlebot menerima 404).'}
            </p>
          </div>
          <div className={styles.publishControlAction}>
            <button
              id="article-is-published"
              type="button"
              role="switch"
              aria-checked={formData.isPublished}
              aria-label="Status tayang artikel"
              onClick={() =>
                setFormData((prev) => ({
                  ...prev,
                  isPublished: !prev.isPublished,
                }))
              }
              className={`${styles.toggleSwitchBtn} ${
                formData.isPublished
                  ? styles.toggleSwitchBtnOn
                  : styles.toggleSwitchBtnOff
              }`}
            >
              <span className={styles.toggleSwitchThumb} />
            </button>
          </div>
        </div>

        <div className={styles.formActions}>
          <button type="submit" disabled={loading} className={styles.btnPrimary}>
            {loading
              ? 'Menyimpan...'
              : isEditing
                ? 'Update Artikel'
                : formData.isPublished
                  ? 'Publish Artikel'
                  : 'Simpan sebagai Draf (OFF)'}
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
