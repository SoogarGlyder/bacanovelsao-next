# SOP Auto-Detect — Update Timeline Kronologis (`linkstart.id`)

Panduan ini adalah SOP standar untuk memperbarui halaman `/timeline` secara otomatis setiap kali ada chapter Aincrad baru di database MongoDB.
Dengan setup auto-diff ini, pengguna cukup mengetik perintah singkat seperti **`"update timeline"`**, **`"update timeline progressive-i"`**, atau **`"cek timeline"`** tanpa perlu menyebutkan daftar chapter secara manual.

---

## 1. Perintah Cepat untuk Pengguna

| Perintah di Chat | Perilaku Agent |
| :--- | :--- |
| `update timeline` | Mendeteksi seluruh chapter Aincrad di MongoDB yang belum masuk ke `src/data/timelineData.js`, lalu langsung menambahkannya pada posisi kronologis yang tepat. |
| `update timeline progressive-i` | Sama seperti di atas, namun difilter khusus untuk novel `progressive-i` (`--novel=progressive-i`). |
| `cek timeline` | Menjalankan deteksi read-only terlebih dahulu untuk melaporkan daftar chapter yang belum masuk timeline. |

---

## 2. SOP Eksekusi Agent (Mode Auto-Detect)

### Langkah 1 — Jalankan Auto-Diff Read-Only ke MongoDB
Jalankan script deteksi berikut untuk mencari chapter yang belum ada di `TIMELINE_DATA` maupun `IGNORED_TIMELINE_URLS`:

```bash
# Cek seluruh novel lingkup Aincrad:
node --env-file=.env.local scripts/check-missing-timeline.mjs

# Atau filter satu novel tertentu jika pengguna menyebut slug novelnya:
node --env-file=.env.local scripts/check-missing-timeline.mjs --novel=<novel_slug>
```

**Aturan Keamanan:**
- **DILARANG** membaca, menyalin, atau menampilkan isi `.env.local` maupun secret produksi.
- Script bersifat **100% read-only**; jangan pernah mengubah dokumen di database MongoDB.
- Jika `missing_count === 0`, **hentikan proses** dan langsung laporkan kepada pengguna bahwa data `/timeline` sudah **sinkron 100%** dengan database.

### Langkah 2 — Filter Volume Campuran & Bab Non-Aincrad
Sebelum menyisipkan hasil `missing_chapters` ke `TIMELINE_DATA`, wajib terapkan aturan filter untuk volume campuran berikut:

- **`early-late` (SAO Vol. 8: *Early and Late*):**
  - **MASUKKAN ke `TIMELINE_DATA`:** hanya cerita berlatar Aincrad, yaitu *Hari Pertama* (*The First Day*) dan *Kasus Pembunuhan di dalam Area* (*A Murder Case in the Area*).
  - **KECUALIKAN ke `IGNORED_TIMELINE_URLS`:** bab non-Aincrad seperti *Calibur* (dan kata penutup/ilustrasi bila bukan bagian kronologi Aincrad) agar tidak terus muncul sebagai missing.
- **`kiss-fly` (SAO Vol. 22: *Kiss and Fly*):**
  - **MASUKKAN ke `TIMELINE_DATA`:** hanya *The Day Before*.
  - **KECUALIKAN ke `IGNORED_TIMELINE_URLS`:** bab non-Aincrad seperti *The Day After*, *Rainbow Bridge*, dan *Sisters' Prayer* agar tidak terus muncul sebagai missing.
- **Volume Aincrad / Progressive lainnya:**
  - Jika ada bab non-cerita/non-kronologi (misalnya *Afterword* / *Kata Penutup*, *Prolog/Ilustrasi* tanpa alur kronologis, atau bab di luar arc Aincrad), masukkan URL-nya ke `IGNORED_TIMELINE_URLS` di `src/data/timelineData.js` disertai komentar singkat.

### Langkah 3 — Rujuk Kronologi Kanon & Sisipkan di Posisi yang Tepat
1. Baca referensi kronologi resmi di `docs/AINCRAD_CHRONOLOGY.md` dan data existing di `src/data/timelineData.js`.
2. Gunakan `excerpt_start` dan `excerpt_end` dari output script untuk memahami isi aktual tiap chapter (antisipasi perbedaan pemotongan bagian di web).
3. Pastikan setiap `url` yang dimasukkan **100% identik** dengan field `url` dari output script (jangan pernah mengarang slug) dan **tidak ada duplikasi `url`** di seluruh `TIMELINE_DATA`.
4. Sisipkan item/blok baru pada **posisi urutan kronologis yang tepat** (gabungkan ke blok tanggal existing jika terjadi pada hari yang sama, atau buat blok tanggal baru bila harinya berbeda).
5. Rapikan ulang nomor `id` seluruh blok secara berurutan (`1, 2, 3, ...`) dari atas ke bawah.

### Langkah 4 — Jaga Konsistensi Format & Gaya Bahasa
- Ikuti struktur objek `TIMELINE_DATA` di `src/data/timelineData.js` tanpa merusak atau menghapus blok lama.
- **`serie`:** ikuti pola existing, misalnya `"Sword Art Online Progressive 001 | Rondo untuk Pedang yang Rapuh - Bagian 1"` (sertakan nama arc bila dalam satu volume terdapat beberapa arc).
- **`title` (WAJIB RINGKAS — Maksimal 13–14 Kata):**
  - **Panjang wajib:** **maksimal 13–14 kata** (target ideal **8–13 kata**, **DILARANG** melebihi 14 kata) agar tampilan kartu `/timeline` tetap rapi dan cepat dipindai pembaca.
  - **Gaya bahasa:** 1 kalimat ringkas (atau maksimal 2 kalimat pendek) dalam bahasa Indonesia yang natural, konkret, akurat sesuai cuplikan chapter, setara gaya bahasa blok `id: 1–3`, dan hindari spoiler akhir berlebihan bila arc belum tuntas.
  - **Contoh standar:**
    - `"Kirito menunjukkan kepada Klein dasar-dasar gim SAO."` *(7 kata)*
    - `"Pengenalan 'fitur' tidak bisa log out oleh Kayaba Akihiko. Lalu, Kirito berpisah dengan Klein."` *(14 kata)*
    - `"Di hari ketujuh, Kirito mulai merasakan tekanan batin yang membuatnya tidak bisa tidur."` *(13 kata)*
  - Setelah mengedit `src/data/timelineData.js`, verifikasi bahwa **0 item** melebihi batas 14 kata.
- **Cakupan `AINCRAD_NOVEL_SLUGS`:** Jika ada novel/side story baru berlatar Aincrad di database MongoDB yang belum terdaftar di `AINCRAD_NOVEL_SLUGS` pada `scripts/check-missing-timeline.mjs`, tambahkan slug-nya agar otomatis ikut terdeteksi ke depannya.
- **Ruang Lingkup File:** hanya ubah `src/data/timelineData.js` (serta `scripts/check-missing-timeline.mjs` bila perlu mendaftarkan slug novel Aincrad baru). Dilarang menyentuh JSX `src/app/timeline/page.jsx`, komponen, atau halaman lain saat update konten timeline rutin.

### Langkah 5 — Verifikasi Wajib (Tanpa Auto-Commit)
1. Jalankan dan pastikan keduanya lulus tanpa error:
   ```bash
   npm run lint
   npm run build
   ```
2. **DILARANG** menjalankan `git commit` atau `git push` otomatis kecuali diminta eksplisit oleh pengguna.
3. Sajikan laporan akhir berisi:
   - Tabel ringkas item yang baru ditambahkan (Tanggal, `serie`, `url`, dan ringkasan `title`) serta daftar URL yang dimasukkan ke `IGNORED_TIMELINE_URLS` (jika ada).
   - Ringkasan hasil `npm run lint` dan `npm run build`.

---

## 3. Checklist Verifikasi Manual Setelah Update
- [ ] Buka `http://localhost:3000/timeline` dan pastikan urutan tanggal serta blok kejadian sudah kronologis.
- [ ] Klik 2–3 tautan chapter yang baru ditambahkan untuk memastikan tidak ada `404`.
- [ ] Jika sudah sesuai, commit manual:
  ```bash
  git add src/data/timelineData.js
  git commit -m "content(timeline): update kronologi Aincrad"
  ```
