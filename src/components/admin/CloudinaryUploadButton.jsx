'use client';

import React, { useRef, useState } from 'react';

export default function CloudinaryUploadButton({
  category = 'misc',
  novelSlug = '',
  publicId = '',
  overwrite = false,
  label = 'Upload Cloudinary',
  uploadingLabel = 'Mengunggah...',
  className = '',
  disabled = false,
  onBeforeSelect,
  onUploaded,
  onError,
}) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleClick = () => {
    if (disabled || uploading) return;
    if (onBeforeSelect) {
      onBeforeSelect();
    }
    inputRef.current?.click();
  };

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setUploading(true);
    if (onError) onError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('category', category);
      if (novelSlug) {
        formData.append('novelSlug', novelSlug);
      }

      const resolvedPublicId =
        typeof publicId === 'function' ? publicId(file) : publicId;
      if (resolvedPublicId) {
        formData.append('publicId', resolvedPublicId);
      }
      if (overwrite) {
        formData.append('overwrite', 'true');
      }

      const response = await fetch('/api/admin/upload', {
        method: 'POST',
        body: formData,
      });

      const result = await response.json().catch(() => ({}));
      if (!response.ok || !result.success || !result.data?.url) {
        throw new Error(result.error || 'Gagal mengunggah gambar ke Cloudinary.');
      }

      if (onUploaded) {
        onUploaded(result.data, file);
      }
    } catch (err) {
      const message = err?.message || 'Gagal mengunggah gambar ke Cloudinary.';
      if (onError) {
        onError(message);
      } else {
        console.error(message);
      }
    } finally {
      setUploading(false);
    }
  };

  return (
    <>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        style={{ display: 'none' }}
        aria-hidden="true"
        tabIndex={-1}
      />
      <button
        type="button"
        onClick={handleClick}
        disabled={disabled || uploading}
        className={className}
      >
        {uploading ? uploadingLabel : label}
      </button>
    </>
  );
}
