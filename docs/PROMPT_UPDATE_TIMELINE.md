# SOP Auto-Detect — Update Timeline Kronologis Multi-Arc (`linkstart.id`)

Panduan ini adalah SOP standar untuk memperbarui halaman `/timeline` secara otomatis setiap kali ada chapter kanon baru di database MongoDB pada salah satu dari 5 arc utama: **`aincrad`**, **`alfheim`**, **`ggo`**, **`underworld`**, dan **`unital-ring`** (yang otomatis tergabung pula ke tab **`Keseluruhan`**).

---

## 1. Perintah Cepat untuk Pengguna

| Perintah di Chat | Perilaku Agent |
| :--- | :--- |
| `update timeline` | Mendeteksi seluruh chapter kanon di MongoDB yang belum masuk ke `src/data/timeline/*.js` lintas semua arc, lalu menambahkannya di posisi kronologis yang tepat. |
| `update timeline <arc>` | Difilter khusus untuk satu arc (`--arc=aincrad`, `alfheim`, `ggo`, `underworld`, atau `unital-ring`). |
| `update timeline <novel_slug>` | Difilter khusus untuk satu novel tertentu (mis. `--novel=moon-cradle-i` atau `--novel=progressive-i`). |
| `cek timeline` | Menjalankan deteksi read-only (`--summary`) untuk melaporkan jumlah dan daftar chapter yang belum masuk timeline per arc tanpa mengubah file. |

---

## 2. Arsitektur Data Modular (`src/data/timeline/`)
- `src/data/timeline/arcs.js`: *Single Source of Truth* metadata 5 arc (`id`, `label`, `period`, `accentColor`, `novelSlugs`).
- `src/data/timeline/aincrad.js` (`AINCRAD_TIMELINE`) — default tab `/timeline`, termasuk Epilog *Hopeful Chant* di posisi pasca-Aincrad (`chronologyOrder: 20260501`).
- `src/data/timeline/alfheim.js` (`ALFHEIM_TIMELINE`) — *Fairy Dance*, *Calibur*, *Mother's Rosario*, & cerita kanon ALO (*Kiss and Fly*).
- `src/data/timeline/ggo.js` (`GGO_TIMELINE`) — *Phantom Bullet* (Vol. 5–6).
- `src/data/timeline/underworld.js` (`UNDERWORLD_TIMELINE`) — *Alicization* (Vol. 9–18) & *Moon Cradle* (Vol. 19–20), memakai **penanggalan ganda** (`date`: kalender HEC, `subDate`: waktu Dunia Nyata Juni–Juli 2026).
- `src/data/timeline/unitalRing.js` (`UNITAL_RING_TIMELINE`) — *Unital Ring* (Vol. 21, 23–28+).
- `src/data/timelineData.js`: Aggregator yang menggabungkan dan mengurutkan seluruh blok berdasarkan `chronologyOrder` ke `TIMELINE_DATA` (untuk tab `Keseluruhan`) serta mengekspor `IGNORED_TIMELINE_URLS`.

---

## 3. SOP Eksekusi Agent (Mode Auto-Detect)

### Langkah 1 — Jalankan Auto-Diff Read-Only ke MongoDB
```bash
# Cek seluruh arc kanon:
node --env-file=.env.local scripts/check-missing-timeline.mjs

# Ringkasan cepat lintas arc (cocok untuk "cek timeline"):
node --env-file=.env.local scripts/check-missing-timeline.mjs --summary

# Filter satu arc tertentu:
node --env-file=.env.local scripts/check-missing-timeline.mjs --arc=underworld

# Filter satu novel tertentu:
node --env-file=.env.local scripts/check-missing-timeline.mjs --novel=moon-cradle-i
```

**Aturan Keamanan:**
- **DILARANG** membaca, menyalin, atau menampilkan isi `.env.local` maupun secret produksi.
- Script bersifat **100% read-only**; jangan pernah mengubah dokumen di MongoDB.
- Jika `missing_count === 0`, **hentikan proses** dan laporkan bahwa timeline target sudah **100% sinkron**.

### Langkah 2 — Filter Volume Campuran & Bab Non-Kronologis
- **`early-late` (SAO Vol. 8):** *Hari Pertama* & *Kasus Pembunuhan di dalam Area* masuk ke `aincrad.js`; *Calibur* masuk ke `alfheim.js`.
- **`kiss-fly` (SAO Vol. 22):** *The Day Before* masuk ke `aincrad.js`; *The Day After*, *Rainbow Bridge*, & *Sisters' Prayer* masuk ke `alfheim.js`.
- **Spin-off non-kanon/paralel** (*Alternative GGO*, *Clover's Regret*, *Gourmet Seekers*, *Mystery Labyrinth*, *Anthology IF*) saat ini sengaja belum dimasukkan (fokus seri kanon utama terlebih dahulu).
- Bab non-cerita (mis. *Afterword* / *Kata Penutup* / galeri ilustrasi tanpa alur) masukkan URL-nya ke `IGNORED_TIMELINE_URLS` di `src/data/timelineData.js`.

### Langkah 3 — Rujuk Kronologi Kanon & Sisipkan di File Arc yang Tepat
1. Rujuk `docs/AINCRAD_CHRONOLOGY.md` (untuk Aincrad) dan data existing di `src/data/timeline/<arc>.js`.
2. Gunakan `excerpt_start` & `excerpt_end` dari output script untuk memahami isi aktual tiap chapter.
3. Pastikan setiap `url` **100% identik** dengan output script dan tidak ada duplikasi `url`.
4. Isi properti wajib tiap blok:
   - `id`: unik per arc (mis. `'aincrad-43'`, `'underworld-1'`, `'unital-ring-1'`).
   - `arc`: `'aincrad' | 'alfheim' | 'ggo' | 'underworld' | 'unital-ring'`.
   - `chronologyOrder`: angka urutan global `YYYYMMDD` (atau `YYYYMMDD.xx` untuk urutan di hari/periode yang sama), agar tab **Keseluruhan** otomatis tersusun presisi dari Nov 2022 sampai Sep 2026+.
   - `date` (dan opsional `subDate` untuk Underworld/Pasca-Aincrad, mis. `date: "Tahun 382 HEC"`, `subDate: "Juli 2026 · Dunia Nyata"`).
   - `event` & `items`.

### Langkah 4 — Jaga Konsistensi Format & Gaya Bahasa
- **`title` (WAJIB RINGKAS — Maksimal 13–14 Kata):**
  - Target ideal **8–13 kata**, **DILARANG** melebihi 14 kata.
  - 1 kalimat ringkas (atau maksimal 2 kalimat pendek) dalam bahasa Indonesia natural, konkret, akurat sesuai cuplikan chapter, dan hindari spoiler akhir berlebihan.
- **Ruang Lingkup File:** saat update konten rutin, hanya ubah file arc terkait di `src/data/timeline/*.js` (dan `src/data/timelineData.js` / `src/data/timeline/arcs.js` bila perlu menambah `IGNORED_TIMELINE_URLS` atau slug novel baru).

### Langkah 5 — Verifikasi Wajib (Tanpa Auto-Commit)
1. Jalankan dan pastikan keduanya lulus tanpa error:
   ```bash
   npm run lint
   npm run build
   ```
2. **DILARANG** menjalankan `git commit` atau `git push` otomatis kecuali diminta eksplisit oleh pengguna.
3. Sajikan laporan akhir berisi tabel item baru (Arc, Tanggal, `serie`, `url`, `title`), hasil `lint` & `build`, dan checklist uji manual browser.
