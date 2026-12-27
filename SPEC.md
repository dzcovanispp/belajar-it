## 1. Header / Navbar (Bersih & Praktis)
- **Kiri:** Ikon buku/kode + nama **Belajar IT**.
- **Kanan:**
  - Link `Beranda` (scroll ke atas)
  - Link `Daftar Materi` (scroll mulus ke daftar kartu materi)
  - Tombol oranye kecil: `Mulai Belajar` (scroll ke daftar materi)

## 2. Hero Banner (Mengikuti Referensi Visual)
Latar gradasi biru tenang (`#3B6FD8` → `#5E92EC`), lapang, dan tidak penuh teks:
- **Sisi Kiri:**
  - Judul singkat & tegas: **"Belajar IT dari Nol"**
  - Subjudul 1 baris: *"Pilih materi, baca singkat, langsung latihan."*
  - 1 tombol oranye (`#F08A3C`): **"Pilih Materi"** (scroll ke bagian daftar materi)
- **Sisi Kanan:**
  - Ilustrasi SVG flat modern bertema layar belajar, kode, dan buku (warna biru–putih–oranye).

## 3. Tiga Kartu Ringkasan Melayang (Overlap di Bawah Hero)
Tiga kartu putih (`#FFFFFF`, `rounded-2xl`, shadow lembut) yang menumpang setengah di batas bawah hero:
1. **Bahasa Santai** — *"Dijelaskan pelan dari paling dasar."*
2. **Langsung Latihan** — *"Tiap materi punya soal cek paham."*
3. **Gratis & Rapi** — *"Bebas pilih topik kapan saja."*

## 4. Bagian Daftar Materi (Inti Portal)
- Judul bagian singkat: **"Mau Belajar Apa Hari Ini?"**
- **Pencarian & Filter Ringan:**
  - Kotak cari cepat (contoh: ketik `c++`, `python`, `jaringan`).
  - Pill filter kategori: `Semua`, `Pemrograman`, `Teknologi & Hardware` (agar siap menampung materi di luar coding).
- **Grid Kartu Materi** (2 kolom di desktop, 1 kolom di HP, jarak lega):
  Setiap kartu menampilkan:
  - Kotak logo di kiri/atas (memakai gambar dari `public/logos/cpp.png` dan `public/logos/python.png`, otomatis tampilkan ikon/badge cadangan jika gambar belum tersedia).
  - Badge kategori kecil (biru lembut `#EAF2FF`).
  - Judul materi + 1 kalimat deskripsi sangat singkat.
  - Tombol aksi jelas: **"Mulai Belajar →"** (untuk materi aktif) atau badge **"Segera Hadir"** (untuk materi rencana, tombol nonaktif).

## 5. Daftar Materi Awal (`src/data/courses.ts`)
Semua link materi aktif **WAJIB dibuka di tab yang sama** (tanpa `target="_blank"`) agar perpindahan ke web materi terasa menyatu seperti satu website utuh.

1. **Belajar C++**
   - Kategori: `Pemrograman`
   - Status: `active`
   - Deskripsi: *"Pahami dasar logika kode dan pondasi pemrograman C++ dari nol."*
   - Logo: `/logos/cpp.png`
   - URL: `https://belajar-cpp-woad.vercel.app/`

2. **Belajar Python**
   - Kategori: `Pemrograman`
   - Status: `active`
   - Deskripsi: *"Belajar bahasa Python yang simpel untuk logika, data, dan otomasi."*
   - Logo: `/logos/python.png`
   - URL: `https://belajar-python-delta.vercel.app/`

3. **Dasar Jaringan Komputer** *(Kartu Pratinjau)*
   - Kategori: `Teknologi & Hardware`
   - Status: `coming-soon`
   - Deskripsi: *"Mengenal cara kerja internet, IP address, dan jaringan dari awal."*

4. **Dasar Elektronika & IoT** *(Kartu Pratinjau)*
   - Kategori: `Teknologi & Hardware`
   - Status: `coming-soon`
   - Deskripsi: *"Kenalan dengan mikrokontroler, sensor, dan logika perangkat pintar."*

## 6. Footer Minimalis
- Cukup 1 baris rapi di bagian bawah: `Belajar IT — Portal belajar teknologi dari nol.`
