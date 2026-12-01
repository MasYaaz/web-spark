# Panduan Pengelolaan Konten Website SPARK

Seluruh konten dinamis pada website **SPARK** (**Berita**, **Proyek**, **Agenda**, dan **Belajar**) dikelola menggunakan file **`.svx`** (Markdown untuk Svelte) yang terintegrasi dengan **Sveltia CMS** berbasis Git.

---

## Cara Mengelola Konten

Pengurus dapat mengelola konten melalui dua cara:

1. **Melalui Panel Admin (Sveltia CMS — Direkomendasikan):**
   - Buka **`https://<domain-web>/admin`** (atau `http://localhost:5173/admin` saat pengembangan lokal).
   - Login menggunakan akun GitHub yang memiliki akses ke repositori `rflychanw/web-spark`.
   - Pilih koleksi **Berita & Artikel**, **Proyek & Riset**, **Agenda & Kegiatan**, atau **Pusat Belajar (Modul)**, lalu buat/edit konten dan unggah gambar langsung melalui antarmuka CMS.
   - Gambar yang diunggah melalui CMS akan otomatis dikompresi ke format **`.webp`** (maksimal lebar/tinggi `1400px`) dan disimpan ke folder `static/images/`.
   - Setiap perubahan yang disimpan akan masuk ke branch `main` (pratinjau). Untuk menayangkan ke situs produksi publik, lakukan _Pull Request_ / _Merge_ dari branch `main` ke `prod`.

2. **Secara Manual Melalui Kode / Git:**
   - Salin salah satu file template dari folder [`templates/`](./templates/) ke folder koleksi tujuan, lalu ubah ekstensinya dari `.md` menjadi **`.svx`**.
   - Nama file otomatis menjadi URL (_slug_) halaman, sehingga wajib menggunakan huruf kecil semua, tanpa spasi, dan dipisah tanda hubung (`-`), contoh: `juara-1-hackathon-iot-2026.svx`.
   - Blok metadata (`---` di paling atas file) wajib selalu berada di baris pertama tanpa spasi kosong di atasnya.

---

## Daftar Template Siap Salin

| Koleksi                   | Folder Tujuan (`.svx`) | File Template Referensi                                        |
| :------------------------ | :--------------------- | :------------------------------------------------------------- |
| **Berita & Artikel**      | `src/content/berita/`  | [`templates/contoh-berita.md`](./templates/contoh-berita.md)   |
| **Proyek & Riset**        | `src/content/proyek/`  | [`templates/contoh-proyek.md`](./templates/contoh-proyek.md)   |
| **Agenda & Kegiatan**     | `src/content/agenda/`  | [`templates/contoh-agenda.md`](./templates/contoh-agenda.md)   |
| **Pusat Belajar (Modul)** | `src/content/belajar/` | [`templates/contoh-belajar.md`](./templates/contoh-belajar.md) |

---

## 1. Pedoman Penulisan Berita

- **Lokasi file konten:** `src/content/berita/<slug-berita>.svx`
- **Lokasi aset gambar:** `static/images/berita/` (diakses di kode dengan path `/images/berita/<nama-file>` atau cukup tuliskan `<nama-file>`)
- **Template siap salin:** [`templates/contoh-berita.md`](./templates/contoh-berita.md)

### Skema Metadata (Frontmatter)

| Properti      |  Wajib?  | Tipe / Pilihan Nilai                                                | Keterangan & Contoh                                                                               |
| :------------ | :------: | :------------------------------------------------------------------ | :------------------------------------------------------------------------------------------------ |
| `category`    |    Ya    | `'Prestasi'` \| `'Pengumuman'` \| `'Liputan'` \| `'Artikel Teknis'` | Harus persis sama besar-kecil hurufnya dengan salah satu dari 4 pilihan di samping.               |
| `title`       |    Ya    | Teks (`string`)                                                     | Judul lengkap artikel/berita. Bungkus dengan tanda kutip `"..."` jika mengandung titik dua (`:`). |
| `publishedAt` |    Ya    | Tanggal ISO (`YYYY-MM-DD`)                                          | Format tahun-bulan-tanggal untuk pengurutan otomatis, contoh: `2026-11-29`.                       |
| `author`      |    Ya    | Teks (`string`)                                                     | Nama penulis atau divisi, contoh: `Divisi Media & Publikasi` atau `Budi Santoso`.                 |
| `readTime`    |    Ya    | Teks (`string`)                                                     | Estimasi waktu baca, contoh: `5 menit baca`.                                                      |
| `cover`       | Opsional | Nama file / Path (`string`)                                         | Contoh: `esp32-mqtt-cover.webp` atau `/images/berita/esp32-mqtt-cover.webp`.                      |
| `excerpt`     |    Ya    | Teks (`string`)                                                     | Ringkasan singkat 1–2 kalimat yang tampil di kartu daftar berita.                                 |

---

## 2. Pedoman Penulisan Proyek

- **Lokasi file konten:** `src/content/proyek/<slug-proyek>.svx`
- **Lokasi aset gambar:** `static/images/proyek/` (diakses dengan path `/images/proyek/<nama-file>` atau cukup `<nama-file>`)
- **Template siap salin:** [`templates/contoh-proyek.md`](./templates/contoh-proyek.md)

### Skema Metadata (Frontmatter)

| Properti   |  Wajib?  | Tipe / Pilihan Nilai                                                                      | Keterangan & Contoh                                                                       |
| :--------- | :------: | :---------------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------- |
| `title`    |    Ya    | Teks (`string`)                                                                           | Nama proyek atau sistem yang dibangun.                                                    |
| `author`   |    Ya    | Teks (`string`)                                                                           | Nama ketua tim, kreator utama, atau tim pengembang.                                       |
| `category` |    Ya    | `'Internet of Things'` \| `'Machine Learning'` \| `'Web & Mobile'` \| `'UI/UX'`           | Bidang utama proyek (wajib pilih salah satu persis seperti di samping).                   |
| `year`     |    Ya    | Teks 4 digit (`string`)                                                                   | Tahun pengerjaan proyek, contoh: `"2026"` (pakai tanda kutip agar dibaca sebagai string). |
| `status`   |    Ya    | `'Selesai'` \| `'Purwarupa'` \| `'Riset Berjalan'`                                        | Tahap pengembangan saat ini.                                                              |
| `tags`     |    Ya    | Daftar teks (`string[]`)                                                                  | Teknologi/tools yang dipakai, contoh: `["ESP32", "SvelteKit", "MQTT"]`.                   |
| `summary`  |    Ya    | Teks (`string`)                                                                           | Deskripsi singkat 1–2 kalimat untuk kartu etalase proyek.                                 |
| `cover`    | Opsional | Nama file / Path (`string`)                                                               | Gambar utama/thumbnail proyek, contoh: `smart-greenhouse-cover.webp`.                     |
| `gallery`  | Opsional | Daftar gambar (`string[]` atau `{ image: string }[]`)                                     | Foto dokumentasi atau _screenshot_ tambahan untuk galeri di halaman detail.               |
| `visual`   | Opsional | `'sphere'` \| `'ring'` \| `'cube'` \| `'cube-dark'` \| `'sphere-white'` \| `'cube-white'` | Variasi bentuk visual dekoratif 3D/geometris kartu (jika proyek belum memiliki `cover`).  |
| `members`  | Opsional | Daftar teks (`string[]`)                                                                  | Daftar seluruh anggota tim yang terlibat.                                                 |
| `repoUrl`  | Opsional | URL `https://...`                                                                         | Tautan repositori GitHub/GitLab proyek (wajib diawali `https://`).                        |
| `demoUrl`  | Opsional | URL `https://...`                                                                         | Tautan aplikasi live, video demo, atau dokumentasi eksternal (wajib diawali `https://`).  |

---

## 3. Pedoman Penulisan Agenda & Kegiatan

- **Lokasi file konten:** `src/content/agenda/<slug-agenda>.svx`
- **Lokasi aset gambar:** `static/images/agenda/` (diakses dengan path `/images/agenda/<nama-file>` atau cukup `<nama-file>`)
- **Template siap salin:** [`templates/contoh-agenda.md`](./templates/contoh-agenda.md)

### Skema Metadata (Frontmatter)

| Properti            |  Wajib?  | Tipe / Pilihan Nilai                                       | Keterangan & Contoh                                                                                                           |
| :------------------ | :------: | :--------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------- |
| `category`          |    Ya    | `'Workshop'` \| `'Seminar'` \| `'Lomba'` \| `'Pengumuman'` | Kategori kegiatan (wajib persis seperti salah satu dari 4 pilihan).                                                           |
| `status`            |    Ya    | `'Mendatang'` \| `'Berlangsung'` \| `'Selesai'`            | Status pelaksanaan kegiatan saat ini.                                                                                         |
| `title`             |    Ya    | Teks (`string`)                                            | Nama agenda atau kegiatan.                                                                                                    |
| `date`              |    Ya    | Tanggal & Waktu ISO                                        | Format ISO dengan zona waktu WIB (`+07:00`), contoh: `2026-11-21T09:00:00+07:00`.                                             |
| `time`              |    Ya    | Teks (`string`)                                            | Teks jam pelaksanaan yang tampil di kartu, contoh: `09.00 – 12.00 WIB`.                                                       |
| `location`          |    Ya    | Teks (`string`)                                            | Lokasi fisik atau platform daring, contoh: `Lab Komputer` atau `Online (Discord SPARK)`.                                      |
| `cover`             | Opsional | Nama file / Path (`string`)                                | Poster atau banner kegiatan, contoh: `workshop-ui-ux.webp`.                                                                   |
| `summary`           |    Ya    | Teks (`string`)                                            | Ringkasan singkat 1–2 kalimat untuk kartu daftar agenda.                                                                      |
| `speaker`           | Opsional | Teks (`string`)                                            | Nama pemateri, narasumber, atau divisi penyelenggara.                                                                         |
| `registrationLabel` | Opsional | Teks (`string`)                                            | Teks tombol pendaftaran/kontak, contoh: `Daftar via Google Form`, `Hubungi Narahubung (WA)`, atau `Daftar via Discord SPARK`. |
| `registrationUrl`   | Opsional | URL (`https://...`, `mailto:...`, `tel:...`)               | Tautan pendaftaran atau kontak. Kosongkan jika kegiatan bersifat terbuka tanpa tombol registrasi.                             |
| `description`       | Opsional | Daftar paragraf (`string[]`)                               | Poin-poin paragraf deskripsi kegiatan yang ditampilkan di bagian atas deskripsi.                                              |

---

## 4. Pedoman Penulisan Pusat Belajar (Modul Pembelajaran)

- **Lokasi file konten:** `src/content/belajar/<slug-modul>.svx`
- **Lokasi aset gambar:** `static/images/belajar/` (opsional; jika `image_url` / `coverUrl` dikosongkan dan `livePreviewUrl` diisi, sistem otomatis mengambil pratinjau _screenshot_ langsung dari URL web modul)
- **Template siap salin:** [`templates/contoh-belajar.md`](./templates/contoh-belajar.md)

### Skema Metadata (Frontmatter)

| Properti         |  Wajib?  | Tipe / Pilihan Nilai   | Keterangan & Contoh                                                                                                                               |
| :--------------- | :------: | :--------------------- | :------------------------------------------------------------------------------------------------------------------------------------------------ |
| `title`          |    Ya    | Teks (`string`)        | Judul modul pembelajaran, contoh: `Mengenal ESP`.                                                                                                 |
| `slug`           |    Ya    | Teks (`string`)        | Slug URL halaman modul, harus sama dengan nama file tanpa `.svx`, contoh: `mengenal-esp`.                                                         |
| `tag`            |    Ya    | Teks (`string`)        | Label badge modul pada kartu, contoh: `Modul Utama`, `Dasar IoT`, atau `Machine Learning`.                                                        |
| `order`          | Opsional | Angka (`number`)       | Nomor urut tampilan modul pada halaman daftar (angka kecil tampil lebih dulu, default: `99`).                                                     |
| `description`    |    Ya    | Teks (`string`)        | Ringkasan deskripsi modul yang tampil di kartu daftar dan bagian atas halaman detail.                                                             |
| `author`         |    Ya    | Teks (`string`)        | Nama penyusun, kontributor, atau divisi pengembang modul, contoh: `svanggryp`.                                                                    |
| `authorAvatar`   | Opsional | Path gambar (`string`) | Foto profil penyusun, contoh: `/images/anggota/seva.webp` (jika kosong otomatis memakai ikon profil bawaan).                                      |
| `authorRole`     | Opsional | Teks (`string`)        | Keterangan peran/kontribusi penyusun pada kartu profil di halaman detail modul.                                                                   |
| `image_url`      | Opsional | Path / URL (`string`)  | Gambar pratinjau manual utama (contoh: `/images/belajar/esp-preview.webp` atau URL eksternal). Prioritas utama sebelum `coverUrl` & auto-preview. |
| `coverUrl`       | Opsional | Path / URL (`string`)  | Alternatif path gambar pratinjau manual jika `image_url` tidak diisi.                                                                             |
| `repoUrl`        | Opsional | URL `https://...`      | Tautan repositori GitHub sumber/modifikasi modul (wajib diawali `https://`).                                                                      |
| `livePreviewUrl` | Opsional | URL `https://...`      | Tautan web portal interaktif modul untuk tombol akses & pratinjau langsung otomatis (wajib diawali `https://`).                                   |

---

## 5. Checklist Sebelum Commit / Publish

1. **Nama file `.svx` sudah huruf kecil semua** dan tidak memakai spasi (gunakan `-`).
2. **Gambar `cover`, `gallery`, dan `image_url` / `coverUrl` sudah berada di subfolder yang sesuai** (`static/images/berita`, `static/images/proyek`, `static/images/agenda`, atau `static/images/belajar`) dengan format `.webp` dan ukuran ringan (disarankan di bawah `300 KB`).
3. **Nilai `category` dan `status` persis sama** dengan daftar opsi yang diizinkan (termasuk huruf kapitalnya).
4. **Properti `year` pada Proyek dibungkus tanda kutip** (`"2026"`), `order` pada Belajar berupa angka tanpa tanda kutip (`1`), dan seluruh tautan URL eksternal (`repoUrl`, `demoUrl`, `registrationUrl`, `livePreviewUrl`) diawali protokol yang valid (`https://`).
5. Jika mengedit manual di lokal, jalankan `bun run check` atau `bun run build` untuk memastikan tidak ada error parsing sebelum melakukan _push_ ke GitHub.
