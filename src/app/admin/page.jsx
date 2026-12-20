'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import styles from './admin.module.css';
import NovelListAdmin from '@/components/admin/NovelListAdmin';
import NovelForm from '@/components/admin/NovelForm';
import ChapterListAdmin from '@/components/admin/ChapterListAdmin';
import ChapterForm from '@/components/admin/ChapterForm';
import CommentListAdmin from '@/components/admin/CommentListAdmin';
import ArticleForm from '@/components/admin/ArticleForm';
import ArticleListAdmin from '@/components/admin/ArticleListAdmin';

const ADMIN_TABS = [
  { id: 'novels', label: 'Novel' },
  { id: 'chapters', label: 'Chapter' },
  { id: 'articles', label: 'Artikel' },
  { id: 'comments', label: 'Komentar' },
];

export default function AdminDashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState('chapters');

  const [novelToEdit, setNovelToEdit] = useState(null);
  const [chapterToEdit, setChapterToEdit] = useState(null);
  const [articleToEdit, setArticleToEdit] = useState(null);

  const [refreshCounter, setRefreshCounter] = useState(0);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    const checkScroll = () => {
      setShowScrollTop(window.scrollY > 360);
    };
    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    return () => window.removeEventListener('scroll', checkScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToElement = (elementId) => {
    requestAnimationFrame(() => {
      const target = document.getElementById(elementId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch('/api/admin/auth/logout', { method: 'POST' });
    } catch (err) {
      console.error('Logout error:', err);
    } finally {
      router.replace('/admin/login');
      router.refresh();
    }
  };

  const handleSaveSuccess = () => {
    setNovelToEdit(null);
    setChapterToEdit(null);
    setArticleToEdit(null);
    setRefreshCounter((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setNovelToEdit(null);
    setChapterToEdit(null);
    setArticleToEdit(null);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setNovelToEdit(null);
    setChapterToEdit(null);
    setArticleToEdit(null);
  };

  const handleEditNovel = (novel) => {
    setActiveTab('novels');
    setChapterToEdit(null);
    setArticleToEdit(null);
    setNovelToEdit(novel);
    scrollToElement('edit-novel-form');
  };

  const handleEditChapter = (chapter) => {
    setActiveTab('chapters');
    setNovelToEdit(null);
    setArticleToEdit(null);
    setChapterToEdit(chapter);
    scrollToElement('edit-chapter-form');
  };

  const handleEditArticle = (article) => {
    setActiveTab('articles');
    setNovelToEdit(null);
    setChapterToEdit(null);
    setArticleToEdit(article);
    scrollToElement('edit-article-form');
  };

  return (
    <div className={styles.adminContainer}>
      <header className={styles.adminHeader}>
        <div>
          <h1 className={styles.adminTitle}>Dashboard Admin CMS</h1>
          <p className={styles.adminSubtitle}>
            Kelola katalog Novel, Chapter, Artikel Blog, dan Moderasi Komentar linkstart.id
          </p>
        </div>
        <div className={styles.headerActions}>
          <Link href="/" className={styles.homeBtn}>
            Lihat Situs
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className={styles.logoutBtn}
          >
            {loggingOut ? 'Keluar...' : 'Logout'}
          </button>
        </div>
      </header>

      <nav className={styles.moduleTabs} aria-label="Modul Admin CMS">
        {ADMIN_TABS.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => handleTabChange(tab.id)}
              className={`${styles.moduleTabBtn} ${
                isActive ? styles.moduleTabBtnActive : ''
              }`}
              aria-pressed={isActive}
            >
              {tab.label}
            </button>
          );
        })}
      </nav>

      {activeTab === 'novels' && (
        <div className={styles.moduleStack}>
          <section id="edit-novel-form" className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>
              {novelToEdit ? `Edit Novel: ${novelToEdit.title}` : 'Buat Novel Baru'}
            </h2>
            <NovelForm
              novelToEdit={novelToEdit}
              onSaveSuccess={handleSaveSuccess}
              onCancelEdit={handleCancelEdit}
              styles={styles}
            />
          </section>

          <section id="kelola-novel" className={styles.sectionCard}>
            <h2 className={styles.sectionTitle}>Daftar Novel</h2>
            <NovelListAdmin
              refreshToggle={refreshCounter}
              onEditNovel={handleEditNovel}
              styles={styles}
            />
          </section>
        </div>
      )}

      {activeTab === 'chapters' && (
        <div className={styles.moduleStack}>
          <section id="edit-chapter-form" className={styles.sectionCard}>
            <h2
              className={styles.sectionTitle}
              style={{ borderLeftColor: '#FF9800' }}
            >
              {chapterToEdit
                ? `Edit Chapter: ${chapterToEdit.title}`
                : 'Buat Chapter Baru'}
            </h2>
            <ChapterForm
              chapterToEdit={chapterToEdit}
              onSaveSuccess={handleSaveSuccess}
              onCancelEdit={handleCancelEdit}
              styles={styles}
            />
          </section>

          <section id="kelola-chapter" className={styles.sectionCard}>
            <h2
              className={styles.sectionTitle}
              style={{ borderLeftColor: '#FF9800' }}
            >
              Daftar Chapter
            </h2>
            <ChapterListAdmin
              onEditChapter={handleEditChapter}
              refreshToggle={refreshCounter}
              styles={styles}
            />
          </section>
        </div>
      )}

      {activeTab === 'articles' && (
        <div className={styles.moduleStack}>
          <section id="edit-article-form" className={styles.sectionCard}>
            <h2
              className={styles.sectionTitle}
              style={{ borderLeftColor: '#4CAF50' }}
            >
              {articleToEdit
                ? `Edit Artikel: ${articleToEdit.title}`
                : 'Buat Artikel Baru'}
            </h2>
            <ArticleForm
              articleToEdit={articleToEdit}
              onSaveSuccess={handleSaveSuccess}
              onCancelEdit={handleCancelEdit}
              styles={styles}
            />
          </section>

          <section id="kelola-artikel" className={styles.sectionCard}>
            <h2
              className={styles.sectionTitle}
              style={{ borderLeftColor: '#4CAF50' }}
            >
              Daftar Artikel Blog
            </h2>
            <ArticleListAdmin
              onEditArticle={handleEditArticle}
              refreshToggle={refreshCounter}
              styles={styles}
            />
          </section>
        </div>
      )}

      {activeTab === 'comments' && (
        <div className={styles.moduleStack}>
          <section id="kelola-komentar" className={styles.sectionCard}>
            <h2
              className={styles.sectionTitle}
              style={{ borderLeftColor: '#e5484d' }}
            >
              Moderasi Komentar Pembaca
            </h2>
            <p className={styles.fieldHint} style={{ marginTop: 0 }}>
              Hapus komentar yang mengandung spam, spoiler tanpa peringatan, atau kata kasar.
            </p>
            <CommentListAdmin styles={styles} />
          </section>
        </div>
      )}

      <button
        type="button"
        className={`${styles.scrollTopBtn} ${showScrollTop ? styles.showScroll : ''}`}
        onClick={scrollToTop}
        aria-label="Kembali ke atas"
        title="Kembali ke atas"
      >
        ▲
      </button>
    </div>
  );
}
