'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from '../admin.module.css';

export default function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await fetch('/api/admin/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok || !result.success) {
        throw new Error(
          result.error || 'Login gagal. Periksa kembali password Anda.'
        );
      }

      const params = new URLSearchParams(window.location.search);
      const nextParam = params.get('next');
      const targetPath =
        nextParam && nextParam.startsWith('/admin') && nextParam !== '/admin/login'
          ? nextParam
          : '/admin';

      router.replace(targetPath);
      router.refresh();
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.loginPage}>
      <div className={styles.loginCard}>
        <div className={styles.loginHeader}>
          <span className={styles.loginBadge}>Admin CMS</span>
          <h1 className={styles.loginTitle}>Masuk ke Panel Admin</h1>
          <p className={styles.loginSubtitle}>
            Masukkan password administrator untuk mengelola novel, chapter, artikel, dan komentar di <strong>linkstart.id</strong>.
          </p>
        </div>

        {error && (
          <div className={styles.error} role="alert">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className={styles.loginForm}>
          <label htmlFor="admin-password">Password Admin</label>
          <div className={styles.passwordField}>
            <input
              id="admin-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Masukkan password admin..."
              autoComplete="current-password"
              required
              autoFocus
            />
            <button
              type="button"
              className={styles.togglePasswordBtn}
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
            >
              {showPassword ? 'Sembunyikan' : 'Lihat'}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading || !password}
            className={styles.loginSubmitBtn}
          >
            {loading ? 'Memverifikasi...' : 'Masuk ke Dashboard'}
          </button>
        </form>

        <div className={styles.loginFooter}>
          <Link href="/" className={styles.backHomeLink}>
            ← Kembali ke Beranda
          </Link>
        </div>
      </div>
    </div>
  );
}
