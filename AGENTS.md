# AGENTS.md — Panduan & Aturan Kerja Repositori `bacanovelsao-next` (`linkstart.id`)

File ini berisi aturan arsitektur, batasan bisnis, dan standar verifikasi yang **WAJIB dipatuhi** oleh AI agent pada setiap sesi pengembangan maupun refactoring.

---

## 1. Ringkasan Proyek & Stack
- **Domain Production:** `https://www.linkstart.id` (hosted di Vercel + MongoDB Atlas).
- **Tech Stack:** Next.js `16.1.6` (App Router), React `19.2.1`, JavaScript (`.js`/`.jsx` — **bukan TypeScript**), Mongoose `9.x`, CSS Modules + CSS Variables (`src/app/globals.css`).
- **Path Alias:** `@/*` mengarah ke `./src/*` (`jsconfig.json`).
- **Dokumen Rujukan:** Baca `docs/REFACTOR_PLAN.md` jika sedang mengeksekusi tahapan refactoring.

---

## 2. Aturan Mutlak (Non-Negotiable Guardrails)

### A. Keamanan URL & SEO (100% Pertahankan)
- **DILARANG mengubah pola URL publik** yang sudah terindeks Google/Bing:
  - `/:novelSlug`
  - `/:novelSlug/:chapterSlug`
  - `/blog`, `/blog/:slug`
  - `/wiki`, `/wiki/:slug`, `/timeline`
  - `/about`, `/contact`, `/privacy`, `/disclaimer`
- **Canonical & Domain:** Selalu gunakan `https://www.linkstart.id` (wajib pakai `www`) di metadata, canonical, sitemap, dan JSON-LD.
- **Crawlability:**
  - `robots.js` **DILARANG** memblokir `/_next/`. Tetap blokir `/admin/` dan `/api/`.
  - Semua navigasi konten internal (daftar novel, prev/next chapter, artikel terkait) wajib memakai `<Link href="...">`, bukan `<button onClick={() => router.push(...)}>`.
  - Fallback `og:image` / Twitter Card wajib berupa file **PNG/JPG asli** (bukan SVG).
  - Jangan tambahkan schema JSON-LD (seperti `SearchAction`) untuk fitur yang belum ada.

### B. Kompatibilitas Konten HTML Existing
- Konten Novel (sinopsis), Chapter, dan Artikel Blog di MongoDB disimpan sebagai **HTML mentah**.
- **Mode Editor Admin:** Wajib mempertahankan `<textarea>` input HTML mentah. **DILARANG** menggantinya dengan editor WYSIWYG murni yang mengubah atau menghapus tag HTML secara otomatis.
- **Markup Wajib Kompatibel 100%:** Sanitizer dan renderer (`RichContentRenderer`) wajib mempertahankan dan merender dengan benar:
  - Class: `chapter-image-center`, `dinkus`, `math-block`, `math-inline`
  - Atribut: `data-math`, `src`, `alt`, `width`, `height`, `title`, `href`, `target`, `class`, `style`, `id`
  - Tag: `<em>`, `<strong>`, `<i>`, `<b>`, `<img>`, `<h2>`, `<h3>`, `<blockquote>`, `<ul>`, `<ol>`, `<li>`, `<p>`, `<br>`, `<hr>`, `<div>`, `<span>`, `<a>`
  - Konversi baris baru (`\n`) yang sudah dipakai di konten lama.
- **Keamanan `next/image`:** `images.unoptimized: true` aktif di `next.config.mjs` untuk mencegah error `500` proxy `/_next/image` pada gambar eksternal. Tetap pastikan URL gambar dari host di luar `remotePatterns` tidak menyebabkan runtime crash (fallback otomatis ke tag `<img>` standar bila domain tidak terdaftar).

### C. Integritas Database & Keamanan
- **Zero Breaking Change pada Data MongoDB:** Jangan mengubah nama field dokumen existing secara destruktif. Semua data lama (`Novel`, `Chapter`, `Article`, `Comment`, `Setting`) harus tetap terbaca.
- **Relasi Chapter & Komentar:**
  - Query chapter wajib mengikat ke novel induk (`{ novel, chapter_slug }` atau `_id`), jangan hanya `{ chapter_slug }` sendirian.
  - Query komentar harus menjaga kompatibilitas dengan dokumen komentar lama sambil mencegah kebocoran komentar lintas novel.
- **Kredensial:** **DILARANG** membaca, menyalin, atau menampilkan isi `.env.local` maupun secret produksi di output chat atau kode.
- **Proteksi Admin (Local-Only Tanpa Login):** Akses `/admin` dan operasi tulis API sengaja dibuat **local-only tanpa sistem login** melalui double-lock di `src/middleware.js` (`process.env.ADMIN_ENABLED === 'true' && !process.env.VERCEL`). Di production/Vercel (atau ketika `ADMIN_ENABLED !== 'true'`), `/admin` dan `/admin/*` wajib mengembalikan `404`, sementara `GET /api/comments/all` dan seluruh mutasi `POST`/`PUT`/`DELETE` pada `/api/*` (kecuali endpoint publik `POST /api/comments` dan `POST /api/views`) wajib mengembalikan `403`. Jangan pernah membuka akses `/admin` atau API tulis di production/Vercel, dan jangan menambahkan kembali sistem login admin kecuali diminta eksplisit.

### D. Monetisasi & Isolasi `/admin`
- **DILARANG keras** memasang atau mengembalikan **seluruh format iklan Adsterra** (Popunder, Sociobar, Native Banner, Smartlink) demi keamanan akun Google AdSense dan Core Web Vitals.
- Fokus monetisasi: **Google AdSense + Afiliasi Shopee + Saweria**.
- **Isolasi `/admin`:** Route `/admin` dan `/admin/*` wajib **100% bebas** dari script iklan (`adsbygoogle`, dll.) maupun script analitik pengunjung (Google Analytics, Vercel Analytics/Speed Insights).

### E. Performa, Caching & Next.js 16
- **DILARANG melakukan operasi tulis DB saat render Server Component** (misalnya `$inc: { views: 1 }` di dalam `page.jsx`). Penghitungan views dilakukan lewat endpoint client ringan.
- Hindari query DB uncached langsung di `RootLayout` yang mematikan caching seluruh situs.
- Sebelum menulis kode terkait caching Next.js (`unstable_cache`, `revalidateTag`, `revalidatePath`, `use cache`), **cek dulu signature API aktual** di `node_modules/next` agar sesuai dengan Next.js `16.1.6`.

### F. Batasan File & Dependency
- **DILARANG menambah npm dependency baru** tanpa persetujuan eksplisit dari pemilik proyek.
- Jika ada perubahan di `package.json`, wajib jalankan `npm install` agar `package-lock.json` selalu sinkron untuk build Vercel.
- **File Draft Lokal Penulis (JANGAN DIHAPUS):** Jangan hapus file draft HTML lokal di root (seperti `moon-cradle.html`, `support.html`, `unital-ring.html`, `progressive.html`) kecuali diminta secara eksplisit.

---

## 3. Konvensi Kode
- Tetap gunakan JavaScript (`.js`/`.jsx`); jangan konversi file ke TypeScript kecuali diminta.
- Gunakan *Single Source of Truth* untuk daftar seri novel (`src/constants/series.js`), konfigurasi situs (`src/constants/site.js`), dan helper `slugify`.
- Akses database MongoDB diarahkan melalui `src/services/*` (dengan `React.cache()` untuk deduplikasi `generateMetadata` + `Page`) alih-alih query Mongoose tersebar di komponen.
- Patuhi *Rules of Hooks* React secara ketat (dilarang menempatkan conditional `return` sebelum pemanggilan `useEffect`/`useState`/hook lainnya).
- Format response API internal konsisten: `{ success: true, data, meta? }` dan `{ success: false, error }`.

---

## 4. Alur Kerja & Verifikasi Wajib

1. **Disiplin Ruang Lingkup:** Jika diminta mengerjakan satu fase dari `docs/REFACTOR_PLAN.md`, kerjakan **HANYA fase tersebut** dan patuhi bagian *"Apa yang TIDAK Disentuh"*.
2. **Verifikasi Wajib Sebelum Selesai:** Setiap kali mengubah kode, wajib jalankan dan pastikan lulus tanpa error:
   ```bash
   npm run lint
   npm run build
   ```
3. **DILARANG Commit/Push Otomatis:** Jangan jalankan `git commit` atau `git push` kecuali diminta eksplisit oleh pengguna.
4. **Format Laporan Akhir Setiap Tugas:**
   - Daftar file yang dibuat, diubah, dan dihapus.
   - Ringkasan hasil `npm run lint` dan `npm run build`.
   - Checklist uji manual singkat di browser untuk memverifikasi tidak ada regresi sebelum commit.

---

## Shortcut Perintah Rutin
- **Update / Cek Timeline (`"update timeline"`, `"update timeline <arc>"`, `"update timeline <novel_slug>"`, `"cek timeline"`):**
  - Agent WAJIB langsung menjalankan SOP multi-arc di `docs/PROMPT_UPDATE_TIMELINE.md` menggunakan script read-only `scripts/check-missing-timeline.mjs` (tambahkan `--arc=<aincrad|alfheim|ggo|underworld|unital-ring>` atau `--novel=<slug>` bila pengguna menyebut arc/novel tertentu; gunakan `--summary` untuk `"cek timeline"`) tanpa perlu bertanya ulang chapter mana yang harus diinput.
  - Standar ringkasan `title` tiap item timeline: **maksimal 13–14 kata** (target ideal 8–13 kata, dilarang melebihi 14 kata) agar ringkas dan konsisten.
  - Jika tidak ada chapter baru yang ditemukan (`missing_count === 0`), cukup laporkan bahwa timeline sudah sinkron 100% dengan database.
- **Update / Cek Halaman Wiki (`"update halaman wiki"`, `"update wiki"`, `"update halaman wiki <nama-file.md>"`, `"cek wiki"`):**
  - Agent WAJIB langsung menjalankan seluruh 4 langkah SOP terpadu di `docs/PROMPT_UPDATE_WIKI.md` menggunakan `scripts/check-missing-wiki.mjs` (tambahkan `--file=<nama-file.md>` bila pengguna menyebut file tertentu, mis. `progressive-01.md` atau `glossary.md`) dari awal hingga `npm run lint` dan `npm run build` lulus tanpa bertanya ulang istilah mana yang harus dipilih.
  - Jika pengguna hanya meminta `"cek wiki"` / `"cek halaman wiki"`, jalankan Langkah 1 secara read-only lalu laporkan daftar selisihnya tanpa mengubah file.
  - Jika tidak ada istilah baru maupun pembaruan (`missing_count === 0` dan `needs_update_count === 0`), cukup laporkan bahwa Wiki & Glosarium sudah 100% sinkron.
