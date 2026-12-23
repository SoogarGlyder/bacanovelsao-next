# SOP Terpadu — Update Halaman Wiki & Glosarium (`linkstart.id`)

Panduan ini adalah SOP standar untuk sistem **Wiki 2 Lapis** (`Ensiklopedia Utama` di `/wiki/[slug]` + `Glosarium Istilah` di `/wiki`) yang bersumber dari file Markdown glosarium di `docs/glossary/*.md` (serta `docs/glossary.md` bila ada).

Dengan alur terpadu ini, pengguna cukup mengetik **`"update halaman wiki"`** (atau variasinya seperti **`"update wiki"`** maupun **`"update halaman wiki progressive-01.md"`**), lalu agent langsung mengeksekusi seluruh 4 langkah di bawah dari awal hingga `npm run build` lulus tanpa perlu bertanya ulang istilah mana yang harus dipilih.

---

## 1. Perintah Cepat untuk Pengguna

| Perintah di Chat | Perilaku Agent |
| :--- | :--- |
| `update halaman wiki` / `update wiki` | Menjalankan seluruh 4 langkah SOP terhadap seluruh file `*.md` di `docs/glossary/` (dan `docs/glossary.md` bila ada): cek selisih, klasifikasi otomatis, update `glossaryData.js`, pembuatan/pembaruan maksimal 3 halaman penuh `wikiData.js`, serta verifikasi `lint` & `build`. |
| `update halaman wiki <nama-file.md>` | Sama seperti di atas, namun difilter khusus untuk satu file tertentu menggunakan `--file=<nama-file.md>` (mis. `progressive-01.md` atau `glossary.md`). |
| `cek wiki` / `cek halaman wiki` | Menjalankan Langkah 1 secara read-only (`node scripts/check-missing-wiki.mjs --format=text`) lalu melaporkan daftar istilah baru dan istilah yang memiliki tambahan informasi tanpa mengubah file kode. |

---

## 2. SOP Eksekusi Agent (4 Langkah Wajib)

### Langkah 1 — Cek Otomatis (Auto-Diff)
Jalankan script deteksi tanpa dependency tambahan berikut:

```bash
# Pindai seluruh file *.md di docs/glossary/ (dan docs/glossary.md jika ada):
node scripts/check-missing-wiki.mjs

# Atau filter satu file tertentu jika pengguna menyebut nama filenya:
node scripts/check-missing-wiki.mjs --file=<nama-file.md>

# Opsional: ringkasan teks cepat untuk pembacaan singkat:
node scripts/check-missing-wiki.mjs --format=text
```

**Aturan Berhenti Cepat:**
- Periksa `summary.missing_count` dan `summary.needs_update_count`.
- Jika **`missing_count === 0` dan `needs_update_count === 0`**, **hentikan proses segera** dan laporkan bahwa halaman `/wiki` dan Glosarium sudah **100% sinkron** tanpa mengubah file apa pun.

---

### Langkah 2 — Klasifikasi Otomatis (Anti Thin Content)
Klasifikasikan setiap entri dari `missing_terms` dan `needs_update_terms` secara tegas ke dalam 3 jalur berikut demi menjaga kualitas SEO (anti *thin content*):

1. **Masuk `src/data/wikiData.js` (Halaman Penuh `/wiki/[slug]`):**
   - **HANYA** entitas besar yang mampu menopang artikel mendalam sepanjang **~400–800 kata**:
     - Karakter utama atau karakter pendukung penting yang berperan aktif lintas bab/volume (mis. Kirito, Asuna, Argo, Kizmel, Klein, Agil, Kayaba Akihiko, Kibaou, Lind, Morte, Nirrnir).
     - Organisasi atau guild besar (mis. Knights of the Blood, ALS, DKB, Fuurinkazan, Moonlit Black Cats).
     - Dunia atau lokasi utama yang ikonik dan memiliki banyak peristiwa penting (mis. Aincrad, Kota Awal, Kastel Yofel, Volupta).
     - Sistem atau teknologi inti dunia SAO (mis. NerveGear, Sword Skill, Cardinal System).
   - **WAJIB** juga memiliki entri pendamping di `src/data/glossaryData.js` yang menautkan `relatedWikiSlug` ke slug halaman penuhnya.

2. **Masuk `src/data/glossaryData.js` (Glosarium Istilah di `/wiki`):**
   - Seluruh istilah lainnya yang tidak perlu halaman mandiri agar tidak menghasilkan halaman pendek/tipis:
     - *Sword Skill* spesifik, *Extra Skill*, *skill mod*, dan teknik tempur.
     - *Item*, senjata, zirah, aksesori, material *upgrade*, kristal, ramuan, gondola, kuliner khas.
     - Monster biasa, *Field Boss*, *Floor Boss*, dan ras makhluk fantasi.
     - Kota, desa, penginapan, kedai, serta *dungeon* per lantai yang cakupannya terbatas.
     - NPC minor / karakter figuran satu bab.
     - Istilah teknis VR/MMO, antarmuka UI, dan padanan istilah terjemahan untuk pembaca.
   - Kategori wajib salah satu dari 7 kategori standar di `GLOSSARY_CATEGORIES`:
     `Karakter` | `Lokasi` | `Sistem` | `Skill` | `Item` | `Organisasi` | `Lainnya`.

3. **Masuk `IGNORED_GLOSSARY_TERMS` (di `src/data/glossaryData.js`):**
   - Catatan gaya terjemahan internal, instruksi tipografi/HTML, aturan cetak miring kata serapan umum non-SAO (mis. *boxer*, *hot dog*, *club sandwich*, *cosplay*), atau *meta-note* penerjemah yang tidak relevan sebagai entri ensiklopedia/glosarium pembaca.

---

### Langkah 3 — Eksekusi Update & Pembuatan Halaman

#### A. Update Glosarium (`src/data/glossaryData.js`)
- Masukkan dan perbarui **seluruh** istilah kategori Glosarium dari hasil Langkah 1 (baik yang baru maupun yang memiliki tambahan informasi di sumber `.md`).
- Pastikan padanan istilah Indonesia, ejaan bahasa Inggris/Jepang, dan konteks cerita **100% konsisten** dengan `docs/glossary/*.md` (atau `docs/glossary.md`).
- Lengkapi struktur setiap entri:
  ```js
  {
    id: 'slug-unik-kebab-case',
    term: 'Istilah Utama (Format Indonesia)',
    originalTerm: 'Istilah Asli EN/JP',
    category: 'Karakter' | 'Lokasi' | 'Sistem' | 'Skill' | 'Item' | 'Organisasi' | 'Lainnya',
    series: ['SAO', 'Progressive'],
    description: 'Penjelasan ringkas 1–2 kalimat yang informatif, natural, dan bebas spoiler berat.',
    relatedWikiSlug: null, // atau slug valid di WIKI_DATA
    aliases: ['Varian 1', 'Varian 2'],
    sourceHash: '...', // opsional: salin dari output script jika seluruh catatan .md sudah disinkronkan
  }
  ```
- Masukkan istilah internal/non-pembaca ke `IGNORED_GLOSSARY_TERMS`.

#### B. Buat / Perkaya Halaman Penuh (`src/data/wikiData.js`)
- Batasi pembuatan atau pembaruan mendalam **maksimal 3 entitas prioritas tertinggi per sesi** agar kualitas penulisan tetap tajam dan terjaga.
- Kandidat halaman penuh ke-4 dan seterusnya tetap dicatat di laporan akhir sebagai antrean sesi berikutnya (dan pastikan entri ringkasnya tetap masuk `glossaryData.js` dengan `relatedWikiSlug: null` untuk sementara).
- Standar penulisan setiap halaman penuh (`/wiki/[slug]`):
  - **Panjang & Gaya Bahasa:** Target **~400–800 kata** dalam bahasa Indonesia yang mengalir, natural, tidak kaku, dan menghindari pengulangan pola kalimat klise antar artikel.
  - **Struktur Konten:**
    1. `info`: Infobox terstruktur (nama, julukan, afiliasi/peran, seri kemunculan, dsb.).
    2. `description`: Ringkasan **bebas spoiler** di bagian atas yang mengenalkan identitas, peran, dan signifikansi entitas secara mendalam.
    3. `spoilerDetails` *(opsional bila mengandung spoiler lanjutan)*: Detail perjalanan cerita, perkembangan kemampuan/perlengkapan, dan peristiwa penting di bagian bawah (otomatis dirender dalam kotak lipat spoiler di `/wiki/[slug]`).
    4. `glossaryNotes`: Catatan padanan istilah resmi terjemahan Indonesia–Inggris/Jepang yang konsisten dengan `docs/glossary/`.
    5. `stats` & `appearances`: Ringkasan statistik/atribut utama dan daftar kemunculan/kejadian penting dengan **internal link yang valid** ke halaman novel/chapter yang benar-benar ada di database (cek slug novel/chapter yang valid terlebih dahulu; jika belum ada di database, isi `url: null` — **DILARANG** mengarang URL).
    6. `aliases` & `updatedAt`: Lengkapi `aliases` agar `check-missing-wiki.mjs` mengenali semua varian nama, serta isi `updatedAt: 'YYYY-MM-DD'` agar `sitemap.js` mencerminkan pembaruan terbaru.
  - **Zero Breaking Change:** Jangan pernah mengubah slug URL publik halaman `/wiki/[slug]` yang sudah ada (`kirito`, `asuna`, `knights-of-the-blood`, `aincrad`, dst.).
  - **Gambar:** Jika belum ada ilustrasi khusus di `public/images/wiki/`, isi `images: []` (jangan arahkan ke path gambar yang tidak ada).

---

### Langkah 4 — Verifikasi & Laporan Akhir (Tanpa Auto-Commit)

1. Jalankan pengecekan ulang dan verifikasi build wajib hingga seluruhnya lulus tanpa error:
   ```bash
   node scripts/check-missing-wiki.mjs --format=text
   npm run lint
   npm run build
   ```
2. **DILARANG** menjalankan `git commit` atau `git push` otomatis kecuali diminta eksplisit oleh pengguna.
3. Sajikan laporan akhir dalam format tabel ringkas berikut:
   - **(a) Istilah Glosarium yang Ditambah / Diperbarui** (`id`, `term`, `category`, status Tambah/Update, `relatedWikiSlug`) + daftar istilah yang dimasukkan ke `IGNORED_GLOSSARY_TERMS` (jika ada).
   - **(b) Halaman `/wiki/[slug]` yang Dibuat / Diperkaya** (`slug`, judul, tipe, estimasi jumlah kata, tautan internal).
   - **(c) Sisa Antrean Kandidat Halaman Penuh** (jika kandidat halaman penuh melebihi batas 3 entitas per sesi).
   - Ringkasan hasil `npm run lint` dan `npm run build`.
   - Checklist uji manual singkat di browser (`http://localhost:3000/wiki` dan halaman `/wiki/[slug]` yang baru/diperbarui) sebelum commit manual.
