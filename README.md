# SPARK

<p>
  <img src="static/favicon.svg" alt="Logo SPARK" width="96" />
</p>

**Portal komunitas SPARK (Specialized Knowledge &amp; Research) untuk mahasiswa Program Studi Sistem Informasi, UIN Sunan Ampel Surabaya.**

SPARK berfokus pada Internet of Things, Machine Learning, riset terapan, agenda komunitas, dan dokumentasi proyek kolaboratif.

## Fitur

- Profil komunitas, visi, misi, sejarah, pengurus, dan anggota.
- Etalase proyek dengan kategori, status, teknologi, galeri, dan tautan repositori atau demo.
- Daftar agenda beserta status, jadwal, lokasi, pembicara, dan tautan pendaftaran.
- Berita dan artikel berdasarkan kategori serta tanggal publikasi.
- Pusat belajar dengan modul, ringkasan, penyusun, pratinjau, repositori, dan portal demo.
- Pengelolaan konten melalui Sveltia CMS atau file `.svx` langsung.
- Tampilan responsif dengan navigasi, transisi halaman, dan filter konten.

## Teknologi

| Area      | Teknologi                                                                      |
| --------- | ------------------------------------------------------------------------------ |
| Framework | [SvelteKit 3](https://svelte.dev/docs/kit)                                     |
| Bahasa    | [TypeScript](https://www.typescriptlang.org/)                                  |
| UI        | [Svelte 5](https://svelte.dev/) dan [Tailwind CSS 4](https://tailwindcss.com/) |
| Konten    | [mdsvex](https://mdsvex.com/) dan file `.svx`                                  |
| CMS       | [Sveltia CMS](https://github.com/sveltia/sveltia-cms)                          |
| Build     | [Vite 8](https://vite.dev/)                                                    |
| Eksekusi  | Node.js atau Bun                                                               |

## Memulai

### Prasyarat

- [Bun](https://bun.sh/) terpasang.

### Instalasi

```bash
git clone https://github.com/MasYaaz/web-spark.git
cd web-spark
bun install
```

### Jalankan secara lokal

```bash
bun run dev
```

Buka `http://localhost:5173` pada browser.

Untuk membuka server pengembangan pada browser secara otomatis:

```bash
bun run dev -- --open
```

## CMS dan Konten

Konfigurasi CMS tersedia di `static/admin/config.yml`. Panel dapat diakses melalui `/admin` pada lingkungan pengembangan atau produksi.

Konten situs tersimpan sebagai file `.svx`:

```text
src/content/
├── agenda/       # Agenda dan kegiatan
├── berita/       # Berita dan artikel
├── belajar/      # Modul pembelajaran
├── proyek/       # Proyek dan riset
└── templates/    # Template frontmatter
```

Aset publik berada di `static/images/` dan dapat dikelola melalui CMS atau ditempatkan manual sesuai kategori:

```text
static/images/
├── agenda/
├── berita/
├── belajar/
├── anggota/
└── proyek/
```

Panduan lengkap pengelolaan konten, schema metadata, dan checklist publikasi tersedia di [`src/content/PANDUAN_CONTENT.md`](src/content/PANDUAN_CONTENT.md).

## Struktur Proyek

```text
src/
├── content/         # Konten .svx dan template
├── lib/
│   ├── components/  # Komponen Svelte bersama
│   ├── data/        # Loader dan tipe konten
│   ├── server/      # Kode integrasi sisi server
│   └── utils/       # Utilitas aset dan helper
└── routes/
    └── (public)/    # Halaman situs publik
static/
├── admin/           # Konfigurasi dan entry point Sveltia CMS
└── images/          # Gambar dan aset publik
scripts/
└── migrate.ts       # Skrip database lama yang saat ini dinonaktifkan
```

## Skrip Pengembangan

| Perintah          | Fungsi                                                  |
| ----------------- | ------------------------------------------------------- |
| `bun run dev`     | Menjalankan server pengembangan Vite                    |
| `bun run check`   | Menjalankan sinkronisasi SvelteKit dan pemeriksaan tipe |
| `bun run lint`    | Memeriksa format dengan Prettier dan aturan ESLint      |
| `bun run format`  | Memformat berkas proyek dengan Prettier                 |
| `bun run build`   | Membuat build produksi                                  |
| `bun run preview` | Menjalankan hasil build produksi secara lokal           |

## Build Produksi

```bash
bun run check
bun run build
bun run preview
```

Proyek menggunakan `@sveltejs/adapter-auto`, sehingga target deployment dapat dipilih sesuai platform yang mendukung SvelteKit. Pastikan lingkungan produksi sesuai dengan adapter yang dikonfigurasi pada platform deployment.
