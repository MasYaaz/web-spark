# Panduan Pengelolaan Konten Website SPARK

Seluruh konten dinamis pada website **SPARK** (**Berita**, **Proyek**, dan **Agenda**) dikelola menggunakan file **`.svx`** (Markdown untuk Svelte) yang terintegrasi dengan **Sveltia CMS** berbasis Git.

---

## Cara Mengelola Konten

Pengurus dapat mengelola konten melalui dua cara:

1. **Melalui Panel Admin (Sveltia CMS — Direkomendasikan):**
   - Buka **`https://<domain-web>/admin`** (atau `http://localhost:5173/admin` saat pengembangan lokal).
   - Login menggunakan akun GitHub yang memiliki akses ke repositori `rflychanw/web-spark`.
   - Pilih koleksi **Berita & Artikel**, **Proyek & Riset**, atau **Agenda & Kegiatan**, lalu buat/edit konten dan unggah gambar langsung melalui antarmuka CMS.
   - Gambar yang diunggah melalui CMS akan otomatis dikompresi ke format **`.webp`** (maksimal lebar/tinggi `1400px`) dan disimpan ke folder `static/images/`.
   - Setiap perubahan yang disimpan akan masuk ke branch `main` (pratinjau). Untuk menayangkan ke situs produksi publik, lakukan _Pull Request_ / _Merge_ dari branch `main` ke `prod`.

2. **Secara Manual Melalui Kode / Git:**
   - Nama file otomatis menjadi URL (_slug_) halaman, sehingga wajib menggunakan huruf kecil semua, tanpa spasi, dan dipisah tanda hubung (`-`), contoh: `juara-1-hackathon-iot-2026.svx`.
   - Blok metadata (`---` di paling atas file) wajib selalu berada di baris pertama tanpa spasi kosong di atasnya.

---

## 1. Pedoman Penulisan Berita

- **Lokasi file konten:** `src/content/berita/<slug-berita>.svx`
- **Lokasi aset gambar:** `static/images/berita/` (diakses di kode dengan path `/images/berita/<nama-file>` atau cukup tuliskan `<nama-file>`)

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

### Template Siap Salin (`src/content/berita/contoh-berita.svx`)

````markdown
---
category: Artikel Teknis
title: 'Membangun Monitoring Suhu Ruangan dengan ESP32 dan MQTT'
publishedAt: 2026-11-29
author: Divisi Internet of Things
readTime: 5 menit baca
cover: esp32-mqtt-cover.webp
excerpt: Panduan praktis menghubungkan sensor DHT22 pada mikrokontroler ESP32 ke broker MQTT untuk pemantauan data secara real-time.
---

Tulis paragraf pembuka artikel di sini secara ringkas dan langsung pada inti bahasan.

## Latar Belakang & Arsitektur Sistem

Gunakan subjudul (`##` dan `###`) untuk memecah tulisan panjang agar mudah dibaca. Hindari menggunakan `#` (H1) karena sudah dipakai oleh judul utama halaman.

- Poin daftar pertama
- Poin daftar kedua dengan **penekanan tebal**

## Implementasi Kode

```cpp
#include <WiFi.h>
#include <PubSubClient.h>

void setup() {
  Serial.begin(115200);
}
```
````

Tautan eksternal seperti [Dokumentasi Resmi ESP-IDF](https://docs.espressif.com) akan otomatis terbuka di tab baru.

````

---

## 2. Pedoman Penulisan Proyek

- **Lokasi file konten:** `src/content/proyek/<slug-proyek>.svx`
- **Lokasi aset gambar:** `static/images/proyek/` (diakses dengan path `/images/proyek/<nama-file>` atau cukup `<nama-file>`)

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
| `gallery`  | Opsional | Daftar gambar (`string[]` atau `{ image: string }[]`)                                     | Foto dokumentasi atau *screenshot* tambahan untuk galeri di halaman detail.               |
| `visual`   | Opsional | `'sphere'` \| `'ring'` \| `'cube'` \| `'cube-dark'` \| `'sphere-white'` \| `'cube-white'` | Variasi bentuk visual dekoratif 3D/geometris kartu (jika proyek belum memiliki `cover`).  |
| `members`  | Opsional | Daftar teks (`string[]`)                                                                  | Daftar seluruh anggota tim yang terlibat.                                                 |
| `repoUrl`  | Opsional | URL `https://...`                                                                         | Tautan repositori GitHub/GitLab proyek (wajib diawali `https://`).                        |
| `demoUrl`  | Opsional | URL `https://...`                                                                         | Tautan aplikasi live, video demo, atau dokumentasi eksternal (wajib diawali `https://`).  |

### Template Siap Salin (`src/content/proyek/contoh-proyek.svx`)

```markdown
---
title: Smart Greenhouse Monitoring System
author: Tim Riset IoT SPARK
category: Internet of Things
year: "2026"
status: Selesai
tags:
  - ESP32
  - LoRaWAN
  - SvelteKit
  - InfluxDB
summary: Sistem pemantauan kelembapan tanah, intensitas cahaya, dan otomasi penyiraman berbasis LoRaWAN untuk lahan pertanian kampus.
cover: smart-greenhouse-cover.webp
gallery:
  - smart-greenhouse-1.webp
  - smart-greenhouse-2.webp
visual: cube
members:
  - Andi Pratama (Hardware & Firmware)
  - Siti Rahmawati (Backend & Cloud)
  - Dimas Saputra (Frontend Dashboard)
repoUrl: [https://github.com/spark-community/smart-greenhouse](https://github.com/spark-community/smart-greenhouse)
demoUrl: [https://greenhouse-demo.spark.or.id](https://greenhouse-demo.spark.or.id)
---

## Ringkasan Masalah

Jelaskan permasalahan nyata yang melatarbelakangi pembuatan proyek ini serta tujuan yang ingin dicapai.

## Arsitektur & Cara Kerja

1. **Node Sensor:** Mengumpulkan data kelembapan tanah dan suhu udara setiap 5 menit.
2. **Gateway LoRa:** Meneruskan paket data jarak jauh menuju server lokal tanpa bergantung pada Wi-Fi lapangan.
3. **Dashboard Web:** Menampilkan grafik historis dan pemicu aktuator pompa air secara otomatis.

## Hasil & Evaluasi

Tuliskan hasil pengujian purwarupa, akurasi sensor, atau rencana pengembangan tahap berikutnya.
````

---

## 3. Pedoman Penulisan Agenda & Kegiatan

- **Lokasi file konten:** `src/content/agenda/<slug-agenda>.svx`
- **Lokasi aset gambar:** `static/images/agenda/` (diakses dengan path `/images/agenda/<nama-file>` atau cukup `<nama-file>`)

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

### Template Siap Salin (`src/content/agenda/contoh-agenda.svx`)

```markdown
---
category: Workshop
status: Mendatang
title: Workshop UI/UX dengan Figma
date: 2026-11-21T09:00:00+07:00
time: 09.00 – 12.00 WIB
location: Lab Komputer
cover: workshop-ui-ux.webp
summary: Pelatihan praktis merancang antarmuka dan purwarupa aplikasi menggunakan Figma untuk mendukung produk riset IoT dan Machine Learning.
speaker: Divisi Media & Informasi SPARK
registrationLabel: Daftar via Google Form
registrationUrl: [https://forms.gle/contoh-tautan-pendaftaran](https://forms.gle/contoh-tautan-pendaftaran)
description:
  - Peserta akan mempelajari dasar design system, komponen interaktif, hingga pembuatan wireframe antarmuka dashboard monitoring.
  - Terbuka untuk seluruh mahasiswa aktif Program Studi Sistem Informasi UINSA.
---

Catatan tambahan atau syarat perlengkapan peserta (misalnya membawa laptop dan menginstal Figma Desktop) dapat dituliskan di bagian isi Markdown ini.
```

---

## 4. Checklist Sebelum Commit / Publish

1. **Nama file `.svx` sudah huruf kecil semua** dan tidak memakai spasi (gunakan `-`).
2. **Gambar `cover` dan `gallery` sudah berada di subfolder yang sesuai** (`static/images/berita`, `static/images/proyek`, atau `static/images/agenda`) dengan format `.webp` dan ukuran ringan (disarankan di bawah `300 KB`).
3. **Nilai `category` dan `status` persis sama** dengan daftar opsi yang diizinkan (termasuk huruf kapitalnya).
4. **Properti `year` pada Proyek dibungkus tanda kutip** (`"2026"`) dan seluruh tautan URL eksternal (`repoUrl`, `demoUrl`, `registrationUrl`) diawali protokol yang valid (`https://`).
5. Jika mengedit manual di lokal, jalankan `bun run check` atau `bun run build` untuk memastikan tidak ada error parsing sebelum melakukan _push_ ke GitHub.
