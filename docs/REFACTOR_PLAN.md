# Rencana Refactoring Arsitektur `bacanovelsao-next` (`linkstart.id`)

Dokumen ini merupakan cetak biru (blueprint) eksekusi refactoring bertahap untuk proyek **linkstart.id** berdasarkan hasil audit codebase dan konfirmasi aturan bisnis pemilik proyek.

---

## Prinsip & Batasan Mutlak (Guardrails)

1. **100% Pertahankan Struktur URL Publik:** Pola URL `/:novelSlug`, `/:novelSlug/:chapterSlug`, `/blog`, `/blog/:slug`, `/wiki`, `/wiki/:slug`, dan `/timeline` **dilarang diubah** demi menjaga indeks dan ranking SEO yang sudah live di Google & Bing.
2. **Zero Breaking Change pada Data MongoDB Existing:** Seluruh dokumen `Novel`, `Chapter`, `Article`, `Comment`, dan `Setting` yang sudah ada di MongoDB Atlas harus tetap terbaca tanpa kehilangan data maupun komentar.
3. **Kompatibilitas Penuh Markup Konten HTML:** Mode input HTML mentah di Admin CMS wajib dipertahankan (tanpa editor WYSIWYG yang merusak tag) dan 100% kompatibel dengan class/elemen existing (`chapter-image-center`, `dinkus`, `math-block`, `math-inline`, `data-math`, `<em>`, `<strong>`, `<img>`, `<h2>`, `<h3>`, dll.).
4. **Monetisasi Aman untuk Google AdSense & SEO:** Hapus **seluruh format iklan Adsterra** (Popunder, Sociobar, Native Banner, Smartlink) beserta panel/endpoint `adsConfig`-nya secara permanen. Fokus pada **Google AdSense + Afiliasi Shopee + Saweria**, dan pastikan **tidak ada satu pun script iklan atau analitik pengunjung yang dimuat pada route `/admin`**.
5. **Tanpa Dependency Berat Baru:** Seluruh tahapan di bawah dirancang menggunakan API bawaan Next.js 16, React 19, Node.js / Web Crypto API (`crypto.subtle`), dan library yang sudah ada di `package.json` (**0 npm dependency baru**).
6. **Commit per Fase:** Setiap fase bersifat independen, diakhiri dengan `npm run lint`, `npm run build`, dan verifikasi manual sehingga dapat di-`git commit` dalam kondisi stabil sebelum lanjut ke fase berikutnya.

---

## Ringkasan Urutan Fase

| Fase | Fokus Utama | Risiko Regresi | Dampak Bisnis |
| :--- | :--- | :--- | :--- |
| **Fase 1** | Hotfix gambar 500/LCP, aset fallback 404, SEO teknis dasar (`robots`, `sitemap`, canonical), penghapusan total seluruh iklan Adsterra & `adsConfig`, isolasi `/admin`, hapus dead code aman | Sangat Rendah | Kritis (Stabilitas, Kepatuhan AdSense, Crawlability) |
| **Fase 2** | Single Source of Truth konstanta (`series`, `site`), Service/Repository Layer + `React.cache()`, penyatuan HTML Sanitizer & Parser | Rendah | Tinggi (Konsistensi Data & Maintainability) |
| **Fase 3** | SSR/ISR Beranda & Halaman Baca, pisah Views Counter ke client endpoint, hapus waterfall fetch, navigasi `<Link>` | Sedang | Sangat Tinggi (Kecepatan/CWV, SEO Indexing, Penghematan Query DB) |
| **Fase 4** | Autentikasi Admin (Signed HTTP-Only Cookie), optimasi payload list Admin (`.select('-content')`), tab Live Preview HTML, & dukungan layar mobile | Sedang | Sangat Tinggi (Keamanan Production & Kecepatan Isi Konten) |
| **Fase 5** | Perbaikan skema/index DB (`chapter_slug` per novel, fix overwrite `novel_slug`, migrasi aman query `Comment`), standarisasi kontrak API, & uji regresi penuh | Sedang–Tinggi | Tinggi (Integritas Data Jangka Panjang) |

---

## Fase 1: Hotfix Bug Kritis, Keamanan Aset/Fallback, SEO Dasar, & Pembersihan Dead Code

### 1.1 Tujuan & Ruang Lingkup
- **Tujuan:** Menghapus seluruh iklan Adsterra (Popunder, Sociobar, Native Banner, Smartlink) beserta kode `adsConfig`-nya secara total demi keamanan akun Google AdSense dan performa, mengisolasi `/admin` dari script AdSense/analitik, memperbaiki error `500` gambar proxy `/_next/image` & warning LCP, menutup aset fallback 404, memperbaiki kesalahan teknis SEO dasar, serta membersihkan dead code.
- **Ruang Lingkup:** Pembersihan total Adsterra & `adsConfig`, isolasi script di `VisitorScripts.jsx`, konfigurasi `images.unoptimized: true` & eager loading LCP, metadata/SEO statis, aset fallback lokal di `public/`, perbaikan broken links & sanitasi di Wiki/Timeline, `await` pada IndexNow, perbaikan config ESLint flat config, serta penghapusan dead code.
- **Apa yang TIDAK Disentuh:** Arsitektur fetching halaman (CSR/SSR), skema database MongoDB (data koleksi `Setting` tidak dihapus), sistem autentikasi `/admin`, komponen form Admin, fitur Google AdSense / Afiliasi Shopee / Saweria, serta file draft HTML lokal penulis (`moon-cradle.html`, `support.html`, `unital-ring.html`, `progressive.html`).

### 1.2 Daftar Perubahan File
- **Dibuat Baru:**
  - `public/images/placeholder-cover.svg` (aset lokal ringan untuk fallback sampul novel/artikel agar `next/image` tidak crash)
  - `public/social-cover.png` (**WAJIB format raster PNG/JPG asli ukuran 1200×630**, bukan `.svg`, karena crawler WhatsApp, Facebook, dan X/Twitter menolak SVG pada `og:image`; di-generate via `sharp` yang sudah terpasang)
  - `src/components/VisitorScripts.jsx` (komponen client tipis berbasis `usePathname()` untuk memastikan script Google AdSense, analitik, dan `FloatingSettings` tidak pernah dirender di `/admin`)
- **Diubah:**
  - `src/app/layout.jsx` (hapus seluruh Adsterra & query DB `adsConfig`, pindahkan AdSense/analitik/`FloatingSettings` ke `VisitorScripts`)
  - `src/app/admin/page.jsx` (hapus panel & state kontrol iklan Adsterra)
  - `src/app/[novelSlug]/NovelClient.jsx` (set `loading="eager"` pada gambar cover utama sinopsis untuk LCP)
  - `src/app/[novelSlug]/[chapterSlug]/ChapterClient.jsx` (hapus `NativeAd` & fetch `/api/admin/ads-config`)
  - `src/components/RightSidebar.jsx` & `src/components/RightSidebar.module.css` (hapus tombol Smartlink Adsterra & fetch `/api/admin/ads-config`; pertahankan Shopee & Saweria)
  - `src/app/robots.js`
  - `src/app/sitemap.js`
  - `src/lib/indexnow.js`
  - `src/app/api/novels/route.js`
  - `src/app/api/novels/[id]/route.js`
  - `src/app/api/chapters/route.js`
  - `src/app/api/chapters/[id]/route.js`
  - `src/app/api/articles/route.js`
  - `src/app/api/articles/[id]/route.js`
  - `src/components/Home/HomeGrid.jsx` (fallback cover + `loading={index < 4 ? 'eager' : 'lazy'}`)
  - `src/components/NovelList.jsx`
  - `src/app/blog/page.jsx`
  - `src/app/blog/[slug]/page.jsx`
  - `src/app/blog/[slug]/BlogClient.jsx`
  - `src/app/[novelSlug]/page.jsx`
  - `src/app/[novelSlug]/[chapterSlug]/page.jsx`
  - `src/app/wiki/page.jsx`
  - `src/app/wiki/[slug]/page.jsx`
  - `src/data/wiki/characters.js`
  - `src/data/wiki/guilds.js`
  - `src/app/timeline/page.jsx`
  - `src/app/about/page.jsx`, `src/app/contact/page.jsx`, `src/app/disclaimer/page.jsx`, `src/app/privacy/page.jsx`
  - `public/manifest.json`
  - `package.json` & `package-lock.json` (sinkronisasi lockfile via `npm install`)
  - `next.config.mjs` (tambah `images.unoptimized: true` & hapus `serverExternalPackages` tak terpakai)
  - `eslint.config.mjs` (migrasikan ke native flat config `eslint-config-next/core-web-vitals`)
- **Dihapus (Dead Code, Adsterra, & File Yatim):**
  - `src/components/NativeAd.jsx`
  - `src/app/api/admin/ads-config/route.js`
  - `src/components/ThemeToggle.jsx`
  - `src/app/api/chapters/all/route.js`
  - `src/app/api/chapters/slug/[chapterSlug]/route.js`
  - `src/app/api/novels/slug/[novelSlug]/route.js`
  - `data/ads-config.json`
  - `middleware.backup`
  - `src/middleware.backup`
  - *(Pada `src/hooks/useNovelData.js`: hapus fungsi mati `useChapterData` dan `useNovelDetail`, sisakan `useNovelList` untuk sementara hingga Fase 3).*

### 1.3 Langkah Perubahan Konkret
1. **Perbaiki Gambar Error `500` & Warning LCP:**
   - Tambahkan `unoptimized: true` pada konfigurasi `images` di `next.config.mjs` agar gambar `.webp` eksternal (`i.postimg.cc`, `i.imgur.com`) dimuat langsung oleh browser tanpa error `500` dari proxy `/_next/image`.
   - Set `loading="eager"` pada gambar cover utama di `NovelClient.jsx` dan `loading={index < 4 ? 'eager' : 'lazy'}` pada kartu di `HomeGrid.jsx`.
2. **Hapus Total Seluruh Iklan Adsterra & Isolasi `/admin` dari AdSense/Analitik (Aman dari Error `data-nscript` AdSense):**
   - Hapus seluruh format iklan Adsterra: **Popunder** & **Sociobar** (`layout.jsx` / `VisitorScripts.jsx`), **Native Banner** (hapus `NativeAd.jsx` dan pemanggilannya di `ChapterClient.jsx`), serta **Smartlink** (`RightSidebar.jsx` & `.smartlinkBtn` di `RightSidebar.module.css`).
   - Karena `adsConfig`, `/api/admin/ads-config`, dan query `Setting.findOne({ key: 'adsConfig' })` di `layout.jsx` hanya dipakai untuk Adsterra, hapus query tersebut dari `layout.jsx` (sehingga `RootLayout` sekaligus bersih dari query DB uncached), hapus fetch `/api/admin/ads-config` di `ChapterClient.jsx` & `RightSidebar.jsx`, hapus panel kontrol iklan Adsterra di `src/app/admin/page.jsx`, serta hapus route `src/app/api/admin/ads-config/route.js` (koleksi `Setting` di MongoDB tidak disentuh).
   - Pertahankan **Google AdSense**, **Afiliasi Shopee**, dan **Saweria**.
   - Pindahkan perenderan script Google AdSense, analitik (`GoogleAnalytics`, `SpeedInsights`, `Analytics`), dan `<FloatingSettings>` ke `src/components/VisitorScripts.jsx` yang langsung me-return `null` bila `pathname?.startsWith('/admin')`.
   - **Catatan Pengaman AdSense:** Google AdSense menolak atribut `data-nscript` yang disuntikkan otomatis oleh komponen `next/script` (`<Script>`). Gunakan tag `<script async src="...adsbygoogle.js..." crossOrigin="anonymous" />` yang bersih dan pastikan di Console browser tidak muncul error `data-nscript` maupun pemblokiran script AdSense pada halaman publik.
3. **Perbaiki Aset Fallback 404 & Crash `next/image`:**
   - Buat `public/images/placeholder-cover.svg` dan ganti seluruh fallback `https://via.placeholder.com/250x350` (`HomeGrid.jsx`, `NovelList.jsx`) serta `/images/no-image.jpg` (`BlogClient.jsx`) ke `/images/placeholder-cover.svg`.
   - Sediakan file **raster PNG asli** `public/social-cover.png` (dimensi `1200×630`, bukan SVG agar terbaca crawler WhatsApp, Facebook, dan X/Twitter) dan sesuaikan referensi fallback OG image di `layout.jsx`, `blog/page.jsx`, `blog/[slug]/page.jsx`, `[novelSlug]/page.jsx`, dan `[novelSlug]/[chapterSlug]/page.jsx`.
   - Rapikan `public/manifest.json`: hapus icon yang tidak ada (`/favicon.ico`, `/icon-512-maskable.png`, `/icon-192.png`) serta shortcut `/?search=`, gunakan `/favicon.png`, `/icon-256.png`, dan `/icon-512.png`.
4. **Perbaiki SEO Teknis Dasar (`robots`, `sitemap`, Canonical, JSON-LD, IndexNow):**
   - Di `src/app/robots.js`: hapus `'/_next/'` dari array `disallow` (sisakan `['/admin/', '/api/']`).
   - Di `src/app/layout.jsx`: ubah `openGraph.url` dan JSON-LD `WebSite.url` menjadi `https://www.linkstart.id`, serta hapus objek `potentialAction` (`SearchAction` palsu).
   - Di `src/app/sitemap.js`: ganti `.sort({ date: -1 })` pada query `Article` menjadi `.sort({ createdAt: -1 })`, serta tambahkan route `/timeline`, `/wiki`, dan seluruh slug dari `WIKI_DATA` (`/wiki/${slug}`).
   - Di `src/lib/indexnow.js`: tambahkan `signal: AbortSignal.timeout(3500)` pada `fetch` ke Bing, lalu tambahkan `await pingIndexNow(...)` pada `POST/PUT/DELETE` di route API `novels`, `chapters`, dan `articles` agar request tidak terputus di serverless Vercel.
5. **Perbaiki Sanitasi & Konten Statis Wiki/Timeline:**
   - Di `src/app/wiki/[slug]/page.jsx`: bungkus string HTML di `formatDescription` dan `formatInfoValue` dengan `sanitizeHtml(...)`, tambahkan `alternates: { canonical: `/wiki/${slug}` }`, dan ubah domain JSON-LD ke `https://www.linkstart.id`. Tambahkan juga `alternates.canonical` pada `wiki/page.jsx`, `timeline/page.jsx`, `about/page.jsx`, `contact/page.jsx`, `disclaimer/page.jsx`, dan `privacy/page.jsx`.
   - Di `src/data/wiki/characters.js`, `src/data/wiki/guilds.js`, dan `src/app/timeline/page.jsx`: rapikan item `appearances` yang memiliki `url: '#'` atau slug yang belum valid agar dirender sebagai teks biasa bila tidak memiliki URL valid, dan perbaiki salah copy-paste deskripsi pada blok *Aria of a Starless Night* di `timeline/page.jsx`.
6. **Bersihkan Dead Code & Unused Dependencies (+ Sinkronisasi Lockfile):** Hapus file yatim yang terdaftar di bagian 1.2, hapus `serverExternalPackages` yang tidak terpakai di `next.config.mjs`, dan hapus `dompurify` & `react-quill-new` dari `package.json` diikuti menjalankan **`npm uninstall dompurify react-quill-new` / `npm install`** agar `package-lock.json` ikut tersinkronisasi penuh (mencegah kegagalan build/deploy di Vercel).

### 1.4 Kriteria Verifikasi Fase 1
- [ ] `git diff package-lock.json` menunjukkan `package-lock.json` sudah sinkron dengan `package.json`.
- [ ] `file public/social-cover.png` terkonfirmasi berformat raster `PNG image data, 1200 x 630` (bukan SVG).
- [ ] `npm run lint` lulus tanpa error.
- [ ] `npm run build` lulus tanpa error.
- [ ] Buka `/robots.txt` di browser: `/_next/` sudah tidak diblokir, `/admin/` dan `/api/` tetap diblokir.
- [ ] Buka `/sitemap.xml`: URL memakai `https://www.linkstart.id`, halaman `/wiki`, `/wiki/kirito`, `/timeline`, novel, chapter, dan blog muncul lengkap.
- [ ] Buka halaman publik (Beranda/Novel/Chapter) dan cek DevTools Console & Network: script Google AdSense termuat bersih tanpa warning/error `data-nscript`, tidak ada sisa request Adsterra (`profitableratecpmnetwork.com`) maupun `/api/admin/ads-config`, gambar cover tidak mengalami error `500` dari `/_next/image`, dan tidak muncul warning LCP.
- [ ] Pastikan Afiliasi Shopee dan QR Saweria di `RightSidebar` tetap tampil normal.
- [ ] Inspect Element (Network/Elements) pada `/admin`: tidak ada script `adsbygoogle.js`, Adsterra, maupun Google Analytics yang dimuat.

---

## Fase 2: Konstanta Bersama, Service/Repository Layer + `React.cache()`, & Penyatuan HTML Sanitizer/Parser

### 2.1 Tujuan & Ruang Lingkup
- **Tujuan:** Menciptakan satu sumber kebenaran (*Single Source of Truth*) untuk daftar seri novel, konfigurasi domain, pembuat slug, layer akses database, serta pipeline sanitasi & perenderan HTML sebelum mengubah arsitektur rendering halaman di Fase 3.
- **Ruang Lingkup:** Pembuatan modul `src/constants/*`, `src/services/*`, `src/utils/slugify.js`, serta penyatuan sanitizer dan komponen `RichContentRenderer`.
- **Apa yang TIDAK Disentuh:** Struktur URL, tampilan visual CSS halaman pembaca, skema index database, dan mekanisme login Admin.

### 2.2 Daftar Perubahan File
- **Dibuat Baru:**
  - `src/constants/site.js` (konstanta `SITE_URL`, `SITE_NAME`, `DEFAULT_OG_IMAGE`)
  - `src/constants/series.js` (daftar tunggal seri novel + helper `getSerieLabel`)
  - `src/utils/slugify.js` (fungsi tunggal normalisasi slug URL)
  - `src/lib/sanitizeContent.js` (fungsi sanitasi HTML terpusat yang 100% kompatibel dengan class lama & KaTeX)
  - `src/components/RichContentRenderer.jsx` (komponen parser HTML -> React + `next/image` aman + KaTeX + anchor heading TOC)
  - `src/services/novelService.js`
  - `src/services/chapterService.js`
  - `src/services/articleService.js`
  - `src/services/commentService.js`
- **Diubah:**
  - `src/components/Header.jsx` (impor daftar seri dari `src/constants/series.js` + ekstrak hook/helper scroll mask bila perlu)
  - `src/components/Home/CategoryFilter.jsx` (impor daftar seri dari `src/constants/series.js`)
  - `src/components/admin/NovelForm.jsx` (impor daftar seri dari `src/constants/series.js` & `slugify`)
  - `src/components/admin/ArticleForm.jsx` (gunakan `slugify` terpusat)
  - `src/app/[novelSlug]/NovelClient.jsx` (gunakan `RichContentRenderer`)
  - `src/app/[novelSlug]/[chapterSlug]/ChapterClient.jsx` (gunakan `RichContentRenderer`)
  - `src/app/blog/[slug]/BlogClient.jsx` (gunakan `RichContentRenderer` & ekstraktor TOC yang bebas bug `[object-object]`)

### 2.3 Langkah Perubahan Konkret
1. **Sinkronisasi Daftar Seri (`src/constants/series.js`):** Definisikan seluruh 8 seri (`main`, `progressive`, `ggo`, `clover`, `anthology`, `gourmet`, `mystery`, `alternative`) di satu file dan gunakan di `NovelForm.jsx`, `Header.jsx`, dan `CategoryFilter.jsx`.
2. **Penyatuan Sanitizer & `RichContentRenderer.jsx`:**
   - Di `src/lib/sanitizeContent.js`: pertahankan seluruh tag dan atribut yang dibutuhkan konten existing (`img`, `div`, `span`, `br`, `hr`, `h2`, `h3`, `blockquote`, `ul`, `ol`, `li`, `b`, `strong`, `i`, `em`, `a`, `p`, serta atribut `class`, `style`, `id`, `data-math`, `src`, `alt`, `width`, `height`, `title`, `href`, `target`). Pertahankan konversi `\n` menjadi spacer `<div style="height: 0.75em;"></div>`.
   - Di `src/components/RichContentRenderer.jsx`:
     - Tangani `.chapter-image-center`, `.math-block` (`BlockMath`), dan `.math-inline` (`InlineMath`).
     - Untuk tag `<img>`: periksa apakah `src` berasal dari path lokal (`/`) atau domain yang diizinkan di `next.config.mjs` (`i.postimg.cc`, `i.imgur.com`). Jika ya, render `<Image>` Next.js; jika dari domain eksternal lain, fallback otomatis ke `<img loading="lazy" style={{ maxWidth: '100%', height: 'auto' }} />` agar halaman **tidak pernah crash** karena host gambar belum didaftarkan.
     - Untuk `<h2>` dan `<h3>` (mode artikel): ekstrak teks murni secara rekursif dari node AST (bukan `.toString()` pada elemen React) sehingga heading yang mengandung `<em>`/`<strong>` tetap menghasilkan `id` anchor yang bersih dan cocok 100% dengan Daftar Isi.
3. **Bangun Service Layer + `React.cache()` (Dengan Scoping Chapter ke Novel Sejak Awal):**
   - Enkapsulasi semua query Mongoose beserta serialisasi `_id` dan `Date` ke dalam `novelService`, `chapterService`, `articleService`, dan `commentService`.
   - **Catatan Pengaman Query Chapter:** Sebagai fondasi untuk Fase 5 (di mana dua novel berbeda boleh memiliki `chapter_slug` yang sama seperti `prolog`), seluruh fungsi di `chapterService.js` **dilarang keras** mencari chapter hanya dengan `{ chapter_slug }`. Setiap query baca/update chapter wajib selalu mengikat novel induknya: `{ novel: novel._id, chapter_slug }` (setelah me-resolve `novel_slug` -> `novel._id`) atau langsung menggunakan `{ _id: chapterId }`.
   - Bungkus fungsi baca detail (`getNovelBySlug`, `getChapterReadData(novelSlug, chapterSlug)`, `getArticleBySlug`) dengan `React.cache()` untuk menghilangkan query database ganda antara `generateMetadata()` dan `Page()`.

### 2.4 Kriteria Verifikasi Fase 2
- [ ] `npm run lint` dan `npm run build` lulus tanpa error.
- [ ] Tab kategori seri di Beranda, Header, dan dropdown `NovelForm` menampilkan daftar seri yang persis sama (termasuk *Alternative*).
- [ ] Buka halaman Sinopsis Novel, Chapter dengan ilustrasi (`chapter-image-center`) & pemisah `dinkus`, serta Artikel Blog dengan rumus KaTeX (`math-block`/`math-inline`) dan subjudul `<h2>`/`<h3>`: seluruh format tampil identik dengan sebelumnya dan klik Daftar Isi Blog melakukan scroll ke heading yang tepat.

---

## Fase 3: Optimasi Performa & SEO Rendering (SSR/ISR, Pisah Views Counter, Hapus Waterfall, & `<Link>`)

### 3.1 Tujuan & Ruang Lingkup
- **Tujuan:** Mengaktifkan SSR/ISR pada Beranda dan halaman konten agar cepat dan mudah di-crawl mesin pencari, memindahkan perhitungan `views` keluar dari proses render server, memutus request API berulang di client, serta mengubah tombol navigasi chapter menjadi `<Link>`. *(Catatan: `RootLayout` sudah dibersihkan dari query DB uncached dan fetch `/api/admin/ads-config` di `ChapterClient`/`RightSidebar` sudah dihapus sejak Fase 1.)*
- **Ruang Lingkup:** `src/app/page.jsx`, halaman detail novel/chapter/blog, serta endpoint baru `POST /api/views`.
- **Apa yang TIDAK Disentuh:** Pola URL halaman, halaman `/admin`, dan struktur index MongoDB.

### 3.2 Daftar Perubahan File
- **Dibuat Baru:**
  - `src/components/Home/HomeCatalog.jsx` (komponen client ringan untuk filter tab instan berbekal `initialNovels` dari Server Component)
  - `src/app/api/views/route.js` (endpoint ringan pencatat views novel/chapter/artikel)
  - `src/hooks/useTrackView.js` (hook client dengan deduplikasi `sessionStorage` agar tidak dihitung ganda saat refresh dan tidak terpicu oleh bot/prefetch)
- **Diubah:**
  - `src/app/page.jsx` (ubah dari `'use client'` menjadi Server Component dengan ISR + on-demand revalidation)
  - `src/middleware.js` (tambahkan `/api/views` ke daftar `publicPostRoutes` bersama `/api/comments`)
  - `src/app/[novelSlug]/page.jsx` (gunakan `novelService`, sanitasi HTML di server, hapus `$inc: { views: 1 }`, aktifkan `revalidate`)
  - `src/app/[novelSlug]/NovelClient.jsx` (terima HTML yang sudah bersih dari server, panggil `useTrackView`, ubah tombol "Chapter Pertama" menjadi `<Link>`)
  - `src/app/[novelSlug]/[chapterSlug]/page.jsx` (gunakan `chapterService`, hitung `nextNovelSlug` di server, sanitasi HTML di server, hapus `$inc: { views: 1 }`, aktifkan `revalidate`)
  - `src/app/[novelSlug]/[chapterSlug]/ChapterClient.jsx` (hapus `useNovelList`, panggil `useTrackView`, ubah tombol Prev/Next Chapter menjadi `<Link>`)
  - `src/app/blog/page.jsx` (gunakan `articleService` + ISR `revalidate` alih-alih `force-dynamic`)
  - `src/app/blog/[slug]/page.jsx` (ambil `relatedArticles` ringan tanpa field `content` di server, sanitasi HTML di server, hapus `$inc: { views: 1 }`, aktifkan `revalidate`)
  - `src/app/blog/[slug]/BlogClient.jsx` (terima `relatedArticles` dari props server, hapus `fetch('/api/articles')` di client, panggil `useTrackView`)
  - `src/app/api/novels/**`, `src/app/api/chapters/**`, `src/app/api/articles/**` (tambahkan `revalidateTag` / `revalidatePath` setiap kali ada perubahan data dari Admin agar cache ISR langsung segar seketika).

### 3.3 Langkah Perubahan Konkret
1. **SSR + ISR Beranda & Crawlability Seluruh Seri (`HomeCatalog.jsx`):**
   - `src/app/page.jsx` mengambil seluruh daftar novel dari semua 8 seri (hanya field kartu: `title`, `novel_slug`, `serie`, `cover_image`, `last_updated`) di server dan merender `HomeCatalog`.
   - **Catatan Pengaman Crawlability Tab Non-`main`:** Agar novel dari seri selain `main` (`progressive`, `ggo`, `alternative`, dll.) tetap 100% ditemukan crawler tanpa mengorbankan canonical `/`, `HomeCatalog.jsx` tetap me-render seluruh daftar `<Link href="/[novelSlug]">` dari ke-8 seri di dalam HTML SSR awal (menyembunyikan grup seri yang tidak aktif menggunakan CSS class/`hidden`, bukan meng-unmount dari DOM), sekaligus mendukung query opsional `/?serie=<id>` melalui `<Link>` pada tab `CategoryFilter` (dengan `<link rel="canonical" href="https://www.linkstart.id/" />` tetap mengarah ke root `/`). Hasilnya: Googlebot langsung menemukan seluruh novel dari semua seri dalam 1 hop dari Beranda, dan perpindahan tab di browser tetap `0 ms`.
2. **Invalidasi Cache ISR & Kepatuhan Signature Cache Next.js `16.x`:**
   - **Catatan Pengaman Next.js 16.x (Terverifikasi dari `node_modules/next/cache.d.ts` & `revalidate.js`):**
     - `unstable_cache(cb, keyParts, { revalidate, tags })` didukung penuh dari `'next/cache'`.
     - Pada Next.js 16.x, memanggil `revalidateTag(tag)` dengan 1 argumen sudah *deprecated*, sedangkan `updateTag(tag)` akan melempar runtime error `E872` bila dipanggil dari Route Handler (`/api/*`). Oleh karena itu, di seluruh Route Handlers gunakan signature 2 argumen resmi: **`revalidateTag(tag, { expire: 0 })`** untuk invalidasi instan (atau `revalidateTag(tag, 'max')` untuk *stale-while-revalidate*), serta pastikan pemanggilan `revalidatePath` menggunakan path konkret (mis. `revalidatePath('/' + novelSlug)`) atau menyertakan argumen kedua `'page'`/`'layout'` bila menggunakan pola dinamis.
   - Setiap mutasi `POST`/`PUT`/`DELETE` pada `/api/novels/**`, `/api/chapters/**`, dan `/api/articles/**` memanggil `revalidatePath` / `revalidateTag(..., { expire: 0 })` agar halaman ISR langsung segar seketika.
3. **Pisahkan Views Counter (Dengan Ikatan `chapterId` / `novel + chapter_slug`):**
   - Pindahkan increment `views` ke `POST /api/views` yang dipanggil oleh `useTrackView` setelah halaman benar-benar dibuka pembaca di browser (1x per sesi per item via `sessionStorage`).
   - **Catatan Pengaman Views Chapter:** Untuk `type: 'chapter'`, kirimkan `chapterId` (`chapter._id`) atau pasangan `{ novelSlug, chapterSlug }` sehingga query update di `POST /api/views` memfilter `{ _id: chapterId }` (atau `{ novel: novel._id, chapter_slug: chapterSlug }`), **tidak pernah** hanya `{ chapter_slug }`, agar aman saat beberapa novel memiliki `chapter_slug` yang sama di Fase 5.
4. **Sanitasi di Server & Eliminasi Over-fetching Client:** Jalankan `sanitizeContent` di Server Component untuk Novel, Chapter, dan Blog (mengurangi ukuran bundle JS client), suplai `nextNovelSlug` serta `relatedArticles` langsung lewat props server, dan ganti navigasi `<button onClick={() => router.push(...)}>` menjadi `<Link href={...}>`.

### 3.4 Kriteria Verifikasi Fase 3
- [ ] `npm run lint` dan `npm run build` lulus tanpa error maupun deprecation warning `revalidateTag`; output `next build` menunjukkan halaman `/`, `/blog`, `/[novelSlug]`, `/[novelSlug]/[chapterSlug]`, dan `/blog/[slug]` memanfaatkan caching/ISR secara optimal.
- [ ] Uji View Page Source (`curl http://localhost:3000/`) pada Beranda: daftar novel **dari seluruh seri** (bukan hanya `main`) beserta tag `<a href="/...">` sudah tercetak lengkap di HTML server awal.
- [ ] Buka DevTools -> Network saat membuka halaman Chapter: tidak ada lagi request ke `/api/novels?serie=...`; `POST /api/views` mengirim identitas spesifik chapter (`chapterId` / `novelSlug + chapterSlug`).
- [ ] Buka DevTools -> Network saat membuka halaman Artikel Blog: tidak ada lagi request `GET /api/articles` yang mengunduh seluruh isi artikel.
- [ ] Klik kanan tombol "Chapter Pertama", "Chapter Sebelumnya", dan "Chapter Selanjutnya": muncul menu *Open Link in New Tab* karena sudah berupa elemen `<a>` (`<Link>`).

---

## Fase 4: Autentikasi Admin Production & Optimasi Performa/UX Admin CMS

### 4.1 Tujuan & Ruang Lingkup
- **Tujuan:** Mengamankan `/admin` dan seluruh endpoint mutasi API dengan sesi login sesungguhnya agar CMS dapat digunakan langsung di production Vercel (baik dari PC maupun smartphone), menghentikan pengiriman full HTML `content` pada tabel daftar chapter/artikel, dan menambahkan fitur **Live Preview** HTML tanpa merusak markup.
- **Ruang Lingkup:** `src/lib/adminAuth.js`, `src/middleware.js`, halaman login Admin, endpoint auth Admin, komponen `src/components/admin/*`, dan `src/app/admin/*`.
- **Apa yang TIDAK Disentuh:** Halaman pembaca publik, pola URL novel/blog/wiki, dan fitur upload gambar ke cloud storage (ditunda ke proyek fitur terpisah sesuai kesepakatan).

### 4.2 Daftar Perubahan File
- **Dibuat Baru:**
  - `src/lib/adminAuth.js` (pembuatan & verifikasi token sesi HMAC-SHA256 menggunakan Web Crypto API `crypto.subtle` + helper cookie HTTP-Only; **0 dependency baru**)
  - `src/app/admin/login/page.jsx` (halaman login Admin yang bersih & responsif)
  - `src/app/api/admin/auth/login/route.js` (validasi `ADMIN_PASSWORD` + rate limit percobaan login + set HTTP-Only signed cookie)
  - `src/app/api/admin/auth/logout/route.js` (hapus cookie sesi)
  - `.env.example` (dokumentasi variabel `MONGODB_URI`, `ADMIN_PASSWORD`, `ADMIN_SESSION_SECRET`)
- **Diubah:**
  - `src/middleware.js` (ganti pemeriksaan `ADMIN_ENABLED` dengan verifikasi cryptographic signature cookie sesi Admin pada `/admin/*`, mutasi `/api/*`, dan `/api/comments/all`)
  - `src/app/admin/page.jsx` (hapus blokir layar mobile `< 768px`, tambahkan tombol Logout, navigasi tab per modul agar tidak menumpuk semua form sekaligus, dan rapikan alur load data saat klik Edit)
  - `src/app/admin/admin.module.css` (tambahkan responsivitas mobile untuk form, tab, dan wrapper tabel scroll horizontal)
  - `src/app/api/chapters/route.js` & `src/services/chapterService.js` (pastikan list chapter memakai `.select('-content')` + dukung filter novel & paginasi ringan)
  - `src/app/api/articles/route.js` & `src/services/articleService.js` (pastikan list artikel memakai `.select('-content')` + dukung pencarian/paginasi ringan)
  - `src/components/admin/ChapterListAdmin.jsx` (tambahkan paginasi client/server ringan + filter per Novel Induk + fetch full chapter by ID hanya saat tombol Edit diklik)
  - `src/components/admin/ArticleListAdmin.jsx` (tambahkan pencarian & paginasi ringan + fetch full artikel by ID hanya saat tombol Edit diklik)
  - `src/components/admin/ChapterForm.jsx` (pertahankan `<textarea>` HTML mentah, tambah tab **Edit HTML | Live Preview** memakai `RichContentRenderer`, tambah tombol sisip snippet `dinkus` & `chapter-image-center`, auto-suggest `chapter_number` & `chapter_slug` yang bebas diedit manual, serta tombol Batal Edit)
  - `src/components/admin/ArticleForm.jsx` (pertahankan `<textarea>` HTML mentah, tambah tab **Edit HTML | Live Preview** lengkap dengan render KaTeX & gambar)
  - `src/components/admin/NovelForm.jsx` (tambah tab **Edit HTML | Live Preview** untuk sinopsis, auto-suggest `novel_slug` saat mengetik judul baru yang tetap bebas diubah manual, serta tombol Batal Edit)

### 4.3 Langkah Perubahan Konkret
1. **Implementasi Signed Cookie Auth (`src/lib/adminAuth.js` & `src/middleware.js`):**
   - Payload token berisi `{ role: 'admin', exp }` yang ditandatangani dengan HMAC-SHA256 (`ADMIN_SESSION_SECRET`).
   - Cookie diset dengan atribut `HttpOnly`, `SameSite=Strict`, `Path=/`, dan `Secure` (saat `NODE_ENV === 'production'`).
   - Middleware memblokir akses tanpa sesi valid ke `/admin` (redirect ke `/admin/login`), seluruh request `POST`/`PUT`/`DELETE` ke `/api/*` (kecuali `/api/comments`, `/api/views`, `/api/admin/auth/login`, dan **`/api/admin/auth/logout`**), serta `GET /api/comments/all`.
   - **Catatan Pengaman Logout & Deployment Vercel:**
     - Endpoint `POST /api/admin/auth/logout` **wajib masuk daftar pengecualian middleware** agar tetap bisa menghapus cookie setiap saat (tidak pernah melempar HTTP `401` meskipun sesi sudah kedaluwarsa).
     - **Wajib Sebelum Deploy Fase 4 ke Production:** Pasang variabel `ADMIN_PASSWORD` dan `ADMIN_SESSION_SECRET` terlebih dahulu di *Vercel Project Settings -> Environment Variables* sebelum me-merge/deploy Fase 4 agar Anda tidak terkunci di luar `/admin`.
2. **Eliminasi Payload Raksasa di Dashboard Admin:**
   - `GET /api/chapters` dan `GET /api/articles` untuk tabel daftar tidak lagi menyertakan field `content`.
   - Klik tombol **Edit** pada baris tabel akan memanggil `GET /api/chapters/[id]` atau `GET /api/articles/[id]` untuk mengisi `<textarea>` dengan HTML asli yang utuh 100%.
3. **Tab Live Preview Non-Destruktif & Responsivitas Mobile:**
   - Mode edit tetap menggunakan `<textarea>` kode HTML mentah sehingga tag `<em>`, `<strong>`, `chapter-image-center`, `dinkus`, `math-block`, dan `math-inline` tidak pernah diubah otomatis oleh editor.
   - Saat tab **Live Preview** diklik, teks dari `formData.content` dilewatkan ke `sanitizeContent` + `RichContentRenderer` persis seperti tampilan pembaca.
   - Buka akses `/admin` pada viewport mobile (`< 768px`) dengan tata letak responsif.

### 4.4 Kriteria Verifikasi Fase 4
- [ ] `npm run lint` dan `npm run build` lulus tanpa error.
- [ ] Akses `/admin` tanpa login otomatis diarahkan ke `/admin/login`.
- [ ] Uji `curl -X DELETE http://localhost:3000/api/articles/123` tanpa cookie sesi: ditolak dengan HTTP `401 Unauthorized`.
- [ ] Login dengan `ADMIN_PASSWORD` berhasil masuk ke `/admin`, dan tombol Logout menghapus sesi serta mengembalikan ke `/admin/login` (uji juga `POST /api/admin/auth/logout` tanpa cookie: tetap merespons `200 OK`, bukan `401`).
- [ ] Pastikan `ADMIN_PASSWORD` dan `ADMIN_SESSION_SECRET` tercatat di `.env.example` dan siap dipasang di Vercel Environment Variables sebelum deploy production.
- [ ] Cek Network tab saat membuka `/admin`: response `GET /api/chapters` dan `GET /api/articles` ringan (tidak membawa field `content`), dan saat klik **Edit** pada salah satu chapter/artikel, seluruh isi HTML aslinya termuat utuh di `<textarea>`.
- [ ] Uji tab **Live Preview** dengan HTML berisi `dinkus`, `chapter-image-center`, dan `math-inline`: pratinjau tampil akurat tanpa mengubah satu karakter pun pada teks HTML mentah.
- [ ] Buka `/admin` melalui mode responsif DevTools ukuran HP (375px): halaman dapat diakses, tabel dapat di-scroll horizontal, dan form dapat digunakan.

---

## Fase 5: Perapihan Skema/Index DB (Zero Breaking Change), Standarisasi Kontrak API, & Audit Regresi

### 5.1 Tujuan & Ruang Lingkup
- **Tujuan:** Memperbaiki aturan skema dan index database agar beberapa novel bisa memiliki `chapter_slug` yang sama (mis. `prolog`, `bagian-1`), memperbaiki bug penimpaan `novel_slug` kustom, menjaga keutuhan relasi komentar lama maupun baru, menyeragamkan kontrak JSON API, dan menjalankan verifikasi akhir menyeluruh.
- **Ruang Lingkup:** `src/models/*`, `src/services/*`, `src/app/api/**`, `src/components/CommentSection.jsx`, serta panduan/script migrasi index MongoDB Atlas yang aman.
- **Apa yang TIDAK Disentuh:** Struktur URL publik dan isi konten novel/chapter/artikel existing.

### 5.2 Daftar Perubahan File
- **Dibuat Baru:**
  - `scripts/migrate-chapter-index.mjs` (script utilitas *opt-in* satu kali untuk menghapus index lama `chapter_slug_1` dan menyinkronkan compound index `{ novel: 1, chapter_slug: 1 }` di MongoDB Atlas tanpa menyentuh dokumen)
- **Diubah:**
  - `src/models/Novel.js`
  - `src/models/Chapter.js`
  - `src/models/Comment.js`
  - `src/services/novelService.js`
  - `src/services/chapterService.js`
  - `src/services/commentService.js`
  - `src/components/CommentSection.jsx`
  - `src/app/api/novels/route.js` & `src/app/api/novels/[id]/route.js`
  - `src/app/api/chapters/route.js` & `src/app/api/chapters/[id]/route.js`
  - `src/app/api/articles/route.js` & `src/app/api/articles/[id]/route.js`
  - `src/app/api/comments/route.js`, `src/app/api/comments/all/route.js`, & `src/app/api/comments/[id]/route.js`
  - `src/components/admin/NovelListAdmin.jsx`, `ChapterListAdmin.jsx`, `ArticleListAdmin.jsx`, `CommentListAdmin.jsx` (penyesuaian pembacaan format response API yang sudah seragam)

### 5.3 Langkah Perubahan Konkret
1. **Perbaikan Hook Slug di `Novel.js` & `Chapter.js`:**
   - Di `Novel.js`: ubah `pre('validate')` agar `this.novel_slug` hanya di-generate dari `this.title` bila `this.novel_slug` kosong. Jika admin mengisi `novel_slug` kustom, cukup jalankan `slugify(this.novel_slug)` tanpa menimpanya dengan `title`. Terapkan aturan normalisasi serupa saat `PUT` di `novelService` dan `chapterService`.
   - Di `Chapter.js`: tambahkan field `views: { type: Number, default: 0 }` (dokumen lama otomatis terbaca `0`) dan ubah index unik menjadi compound index `ChapterSchema.index({ novel: 1, chapter_slug: 1 }, { unique: true })`.
2. **Strategi Migrasi & Backward-Compatibility Data Lama:**
   - **Index `chapters`:** Sertakan script `scripts/migrate-chapter-index.mjs` (serta instruksi alternatif 1 klik via tab *Indexes* di dashboard MongoDB Atlas untuk menghapus index `chapter_slug_1`). Tidak ada satu pun field dokumen `Chapter` yang diubah namanya, sehingga seluruh URL `/:novelSlug/:chapterSlug` lama 100% tetap bekerja.
   - **Query & Relasi `comments`:**
     - Tambahkan compound index `CommentSchema.index({ novelSlug: 1, chapterSlug: 1, createdAt: -1 })`.
     - Perbarui `CommentSection.jsx` agar mengirim query `GET /api/comments?novelSlug=${encodeURIComponent(novelSlug)}&chapterSlug=${encodeURIComponent(chapterSlug)}`.
     - **Kompatibilitas Komentar Lama:** Di `commentService.getCommentsByTarget(novelSlug, chapterSlug)`, karena semua komentar existing di database sudah menyimpan `novelSlug` (termasuk `novelSlug: "blog"` pada artikel), filter utama menggunakan `{ chapterSlug, $or: [{ novelSlug }, { novelSlug: { $exists: false } }] }` bila `novelSlug` dikirim—sehingga komentar lama tetap muncul 100% namun komentar baru pada novel berbeda yang sama-sama memiliki slug `prolog` tidak akan saling bercampur.
     - **Cascade Update & Cleanup:** Jika admin mengedit `novel_slug` pada Novel atau `chapter_slug` pada Chapter, service otomatis menjalankan `Comment.updateMany` dari slug lama ke slug baru agar komentar yang sudah ada di halaman tersebut tidak terputus. Jika Novel atau Chapter dihapus, komentar miliknya ikut dibersihkan.
     - Tambahkan pembersihan otomatis entri kedaluwarsa (`TTL cleanup`) pada Map rate-limiter komentar agar tidak terjadi kebocoran memori.
3. **Standarisasi Kontrak JSON API:**
   - Seragamkan seluruh Route Handlers internal agar selalu mengembalikan struktur `{ success: true, data, meta? }` untuk sukses dan `{ success: false, error: 'Pesan jelas' }` untuk gagal, lalu bersihkan cabang-cabang defensif `Array.isArray(data) ? ...` di komponen client/admin.

### 5.4 Kriteria Verifikasi Fase 5 (Checklist Regresi Akhir)
- [ ] `npm run lint` dan `npm run build` lulus bersih tanpa warning/error.
- [ ] Jalankan migrasi index chapter, lalu uji membuat dua chapter berjudul/berslug `prolog` pada **dua novel berbeda**: keduanya berhasil disimpan dan masing-masing dapat diakses di `/novel-a/prolog` serta `/novel-b/prolog` tanpa bentrok.
- [ ] Uji membuat novel baru dengan `title: "Sword Art Online Volume 99"` dan `novel_slug` kustom `"sao-vol-99"`: slug tersimpan sebagai `"sao-vol-99"` (tidak lagi ditimpa menjadi `"sword-art-online-volume-99"`).
- [ ] Verifikasi komentar lama pada chapter & artikel blog tetap tampil lengkap, pengiriman komentar baru berfungsi beserta rate-limit 1 menit, dan komentar di `/novel-a/prolog` tidak bocor ke `/novel-b/prolog`.
- [ ] Verifikasi regresi menyeluruh di browser (Desktop & Mobile):
  - Beranda (`/`), Detail Novel (`/:novelSlug`), Baca Chapter (`/:novelSlug/:chapterSlug`), Blog (`/blog`, `/blog/:slug`), Wiki (`/wiki`, `/wiki/:slug`), Timeline (`/timeline`), dan halaman informasi (`/about`, `/contact`, `/privacy`, `/disclaimer`).
  - Fitur pembaca: Dark/Light Mode, pengatur ukuran font (RightSidebar & FloatingSettings), Reading Progress Bar, dan tombol "Terakhir dibaca / Lanjut Baca" (`localStorage`).
  - Monetisasi: Google AdSense tampil bersih di halaman publik, link Afiliasi Shopee & QR Saweria muncul dengan benar, tidak ada sisa script/elemen Adsterra, dan `/admin` bebas 100% dari script iklan/analitik.
