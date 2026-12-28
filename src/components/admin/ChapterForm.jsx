'use client';

import React, { useState, useEffect, useMemo, useRef } from 'react';
import RichContentRenderer from '@/components/RichContentRenderer';
import CloudinaryUploadButton from '@/components/admin/CloudinaryUploadButton';
import { sanitizeContent } from '@/lib/sanitizeContent';
import { slugify } from '@/utils/slugify';

const initialChapterState = {
  novel: '',
  title: '',
  chapter_number: '',
  chapter_slug: '',
  content: '',
};

const DINKUS_SNIPPET = '<div class="dinkus">* * *</div>';
const IMAGE_CENTER_SNIPPET =
  '<div class="chapter-image-center"><img src="https://res.cloudinary.com/URL-GAMBAR.webp" alt="Ilustrasi Chapter" /></div>';

function escapeHtmlAttr(value) {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function ChapterForm({ chapterToEdit, onSaveSuccess, onCancelEdit, styles }) {
  const [formData, setFormData] = useState(initialChapterState);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [novelOptions, setNovelOptions] = useState([]);
  const [editorTab, setEditorTab] = useState('edit');
  const [isSlugManual, setIsSlugManual] = useState(false);
  const [isNumberManual, setIsNumberManual] = useState(false);
  const [uploadError, setUploadError] = useState(null);
  const [uploadNotice, setUploadNotice] = useState(null);

  const textareaRef = useRef(null);
  const selectionRef = useRef(null);
  const isEditing = !!chapterToEdit;

  const selectedNovelSlug = useMemo(() => {
    const matched = novelOptions.find((item) => item._id === formData.novel);
    return matched?.novel_slug || '';
  }, [novelOptions, formData.novel]);

  useEffect(() => {
    let active = true;
    const fetchNovels = async () => {
      try {
        const response = await fetch('/api/novels');
        const result = await response.json().catch(() => ({}));
        if (!response.ok || !result.success) return;
        if (!active) return;
        setNovelOptions(result.data || []);
      } catch (err) {
        console.error(err);
      }
    };
    fetchNovels();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!chapterToEdit && novelOptions.length > 0) {
      setFormData((prev) =>
        prev.novel ? prev : { ...prev, novel: novelOptions[0]._id }
      );
    }
  }, [chapterToEdit, novelOptions]);

  useEffect(() => {
    if (chapterToEdit) {
      setFormData({
        novel: chapterToEdit.novel?._id || chapterToEdit.novel || '',
        title: chapterToEdit.title || '',
        chapter_number:
          chapterToEdit.chapter_number !== undefined && chapterToEdit.chapter_number !== null
            ? String(chapterToEdit.chapter_number)
            : '',
        content: chapterToEdit.content || '',
        chapter_slug: chapterToEdit.chapter_slug || '',
        _id: chapterToEdit._id,
      });
      setIsSlugManual(true);
      setIsNumberManual(true);
      setEditorTab('edit');
      setError(null);
      setSuccess(null);
    } else {
      setFormData((prev) => ({
        ...initialChapterState,
        novel: prev.novel || '',
      }));
      setIsSlugManual(false);
      setIsNumberManual(false);
      setEditorTab('edit');
    }
  }, [chapterToEdit]);

  // Auto-suggest nomor chapter berikutnya berdasarkan novel induk terpilih (tanpa memaksa jika sudah diedit manual)
  useEffect(() => {
    if (isEditing || !formData.novel || isNumberManual) return;

    let active = true;
    const suggestNextChapterNumber = async () => {
      try {
        const res = await fetch(
          `/api/chapters?novel=${encodeURIComponent(formData.novel)}`
        );
        const result = await res.json().catch(() => ({}));
        if (!res.ok || !result.success) return;
        const list = result.data || [];
        if (!active) return;

        const maxNum = list.reduce((max, item) => {
          const num = Number(item.chapter_number);
          return Number.isFinite(num) && num > max ? num : max;
        }, 0);

        setFormData((prev) => {
          if (prev.novel !== formData.novel) return prev;
          return { ...prev, chapter_number: String(maxNum + 1) };
        });
      } catch (err) {
        console.error('Gagal menghitung saran nomor chapter:', err);
      }
    };

    suggestNextChapterNumber();
    return () => {
      active = false;
    };
  }, [formData.novel, isEditing, isNumberManual]);

  const sanitizedPreview = useMemo(() => {
    if (editorTab !== 'preview') return '';
    return sanitizeContent(formData.content);
  }, [editorTab, formData.content]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'novel') {
      if (!isEditing) {
        setIsNumberManual(false);
      }
      setFormData((prev) => ({ ...prev, novel: value }));
      return;
    }

    if (name === 'title') {
      setFormData((prev) => ({
        ...prev,
        title: value,
        chapter_slug: !isEditing && !isSlugManual ? slugify(value) : prev.chapter_slug,
      }));
      return;
    }

    if (name === 'chapter_slug') {
      setIsSlugManual(value.trim().length > 0);
      setFormData((prev) => ({ ...prev, chapter_slug: value }));
      return;
    }

    if (name === 'chapter_number') {
      setIsNumberManual(value.trim().length > 0);
      setFormData((prev) => ({ ...prev, chapter_number: value }));
      return;
    }

    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const captureCursorPosition = () => {
    const textarea = textareaRef.current;
    if (textarea && typeof textarea.selectionStart === 'number') {
      selectionRef.current = {
        start: textarea.selectionStart,
        end: textarea.selectionEnd,
      };
    }
  };

  const insertSnippet = (snippet, savedSelection = null) => {
    const textarea = textareaRef.current;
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

  const handleChapterImageUploaded = (uploaded) => {
    const altText = escapeHtmlAttr(
      formData.title ? `Ilustrasi ${formData.title}` : 'Ilustrasi Chapter'
    );
    const snippet = `<div class="chapter-image-center"><img src="${uploaded.url}" alt="${altText}" /></div>`;
    insertSnippet(snippet, selectionRef.current);
    setUploadError(null);
    setUploadNotice('Gambar berhasil diunggah ke Cloudinary dan disisipkan di posisi kursor.');
  };

  const handleCancel = () => {
    setError(null);
    setSuccess(null);
    setEditorTab('edit');
    setIsSlugManual(false);
    setIsNumberManual(false);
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

    const payload = {
      ...formData,
      chapter_number: Number(formData.chapter_number),
      chapter_slug: formData.chapter_slug ? slugify(formData.chapter_slug) : '',
    };

    const method = isEditing ? 'PUT' : 'POST';
    const url = isEditing ? `/api/chapters/${formData._id}` : '/api/chapters';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.success) {
        throw new Error(result.error || 'Gagal menyimpan chapter.');
      }

      setSuccess(`Chapter berhasil di${isEditing ? 'perbarui' : 'buat'}!`);
      if (!isEditing) {
        setFormData((prev) => ({
          ...initialChapterState,
          novel: prev.novel,
        }));
        setIsSlugManual(false);
        setIsNumberManual(false);
      }
      setEditorTab('edit');
      if (onSaveSuccess) {
        onSaveSuccess();
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={styles.novelForm}>
      {error && <p className={styles.error}>{error}</p>}
      {success && <p className={styles.success}>{success}</p>}

      {novelOptions.length > 0 ? (
        <>
          <label htmlFor="chapter-novel">Novel Induk</label>
          <select
            id="chapter-novel"
            name="novel"
            value={formData.novel}
            onChange={handleChange}
            required
          >
            {novelOptions.map((novel) => (
              <option key={novel._id} value={novel._id}>
                {novel.title} ({novel.serie})
              </option>
            ))}
          </select>

          <label htmlFor="chapter-title">Judul Chapter</label>
          <input
            id="chapter-title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="Contoh: Prolog atau Bab 1 - Dunia Pedang"
            required
          />

          <div className={styles.formRow}>
            <div className={styles.formCol}>
              <label htmlFor="chapter_number">Nomor Chapter</label>
              <input
                id="chapter_number"
                name="chapter_number"
                type="number"
                step="any"
                value={formData.chapter_number}
                onChange={handleChange}
                required
              />
              <small className={styles.fieldHint}>
                Otomatis disarankan dari chapter terakhir, tetap bebas diubah manual.
              </small>
            </div>

            <div className={styles.formCol}>
              <label htmlFor="chapter_slug">Slug URL</label>
              <input
                id="chapter_slug"
                name="chapter_slug"
                type="text"
                value={formData.chapter_slug}
                onChange={handleChange}
                placeholder="slug-url-chapter"
              />
              <small className={styles.fieldHint}>
                Auto-suggest dari judul saat buat baru; bebas diedit manual.
              </small>
            </div>
          </div>

          <div className={styles.editorBlock}>
            <div className={styles.editorHeader}>
              <label htmlFor="chapter-content">Konten Chapter (HTML Mentah)</label>
              <div className={styles.editorTabs} role="tablist" aria-label="Mode editor konten chapter">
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
                    category="chapters"
                    novelSlug={selectedNovelSlug}
                    publicId={(file) => {
                      const chSlug = slugify(formData.chapter_slug || formData.title || '');
                      const stem = slugify(file.name.replace(/\.[^.]+$/, ''));
                      if (chSlug && stem && !stem.startsWith(chSlug)) {
                        return `${chSlug}-${stem}`;
                      }
                      return stem || chSlug;
                    }}
                    overwrite={true}
                    label="+ Upload Gambar (Cloudinary)"
                    className={styles.snippetBtnPrimary}
                    onBeforeSelect={captureCursorPosition}
                    onUploaded={handleChapterImageUploaded}
                    onError={(msg) => {
                      setUploadNotice(null);
                      setUploadError(msg);
                    }}
                  />
                  <button
                    type="button"
                    className={styles.snippetBtn}
                    onClick={() => insertSnippet(DINKUS_SNIPPET)}
                  >
                    + Dinkus (* * *)
                  </button>
                  <button
                    type="button"
                    className={styles.snippetBtn}
                    onClick={() => insertSnippet(IMAGE_CENTER_SNIPPET)}
                  >
                    + Gambar Manual
                  </button>
                </div>

                {uploadError && (
                  <div className={styles.uploadErrorInline}>{uploadError}</div>
                )}
                {uploadNotice && (
                  <div className={styles.uploadNoticeInline}>{uploadNotice}</div>
                )}

                <textarea
                  ref={textareaRef}
                  id="chapter-content"
                  name="content"
                  rows={16}
                  value={formData.content}
                  onChange={handleChange}
                  onSelect={captureCursorPosition}
                  onClick={captureCursorPosition}
                  onKeyUp={captureCursorPosition}
                  onBlur={captureCursorPosition}
                  className={styles.htmlTextarea}
                  placeholder="Tempel atau tulis kode HTML chapter di sini. Letakkan kursor di antara paragraf lalu klik '+ Upload Gambar (Cloudinary)'..."
                  spellCheck="false"
                  data-gramm="false"
                  data-gramm_editor="false"
                  data-enable-grammarly="false"
                  required
                />
              </>
            ) : (
              <div className={styles.previewBox}>
                <div className={styles.previewNotice}>
                  Pratinjau non-destruktif (sanitizeContent + RichContentRenderer). Kode HTML mentah Anda tidak diubah.
                </div>
                {formData.content.trim() ? (
                  <div className={styles.previewContent}>
                    <RichContentRenderer
                      content={sanitizedPreview}
                      isSanitized={true}
                      defaultImageAlt={formData.title || 'Ilustrasi Chapter'}
                      imageContainerClassName={styles.previewImageContainer}
                      imageWrapperClassName={styles.previewImageWrapper}
                      enableMath={true}
                    />
                  </div>
                ) : (
                  <p className={styles.previewEmpty}>
                    Belum ada konten HTML untuk dipratinjau.
                  </p>
                )}
              </div>
            )}
          </div>

          <div className={styles.formActions}>
            <button type="submit" disabled={loading} className={styles.btnPrimary}>
              {loading
                ? 'Memproses...'
                : isEditing
                  ? 'Update Chapter'
                  : 'Simpan Chapter'}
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
        </>
      ) : (
        <p>Memuat daftar novel...</p>
      )}
    </form>
  );
}

export default ChapterForm;
