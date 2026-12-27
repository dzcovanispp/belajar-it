## ATURAN ISOLASI FOLDER (WAJIB DIPATUHI)
1. **Hanya bekerja di folder proyek ini (`./`).** Semua file yang dibuat, dibaca, diubah, atau dihapus harus berada di dalam folder `belajar-it`.
2. **DILARANG KERAS mengakses atau mengubah folder proyek lain** di luar direktori kerja saat ini (tidak boleh menyentuh `../`, folder `belajar-cpp`, `belajar-python`, atau repositori lain mana pun).
3. Portal ini berdiri 100% terpisah dan hanya terhubung ke web materi melalui link URL Vercel.

## Tujuan Proyek
Membangun halaman portal utama **Belajar IT** sebagai pintu masuk untuk memilih materi belajar (pemrograman maupun teknologi IT lainnya). Tampilan bersih, ramah pemula, Bahasa Indonesia paling mudah dipahami, dan tanpa teks berlebih.

## Tech Stack
- **Framework:** Vite + React + TypeScript
- **Styling:** Tailwind CSS
- **Ikon:** `lucide-react`
- **Deployment:** Siap deploy ke Vercel (tambahkan `vercel.json` jika memakai routing)
- **Data Materi:** Terpusat di `src/data/courses.ts` agar sangat mudah ditambah materi baru kapan saja

## Palet Warna (Biru–Putih–Oranye Lembut)
Wajib konsisten dengan tema terang yang adem di mata (tanpa warna neon/silau dan tanpa tema gelap penuh):

| Peran Warna | Kode Hex | Penggunaan |
|---|---|---|
| **Latar Halaman** | `#F5F8FC` | Background utama |
| **Permukaan Kartu** | `#FFFFFF` | Kartu materi & 3 kartu ringkasan (border `#E2E8F0`, shadow halus) |
| **Biru Utama (Hero)** | `#3B6FD8` → `#5E92EC` | Gradasi banner hero atas |
| **Biru Lembut** | `#EAF2FF` | Badge kategori, pill filter aktif, aksen ringan (teks `#2553A6`) |
| **Oranye Aksen (CTA)** | `#F08A3C` (hover `#DE7728`) | Tombol utama ("Pilih Materi", "Mulai Belajar") |
| **Teks Utama** | `#1E293B` | Judul dan teks pokok |
| **Teks Sekunder** | `#5A6B82` | Deskripsi singkat 1 baris dan label |

## Aturan Bahasa & Teks
- Gunakan **Bahasa Indonesia paling sederhana dan santai** (tidak kaku).
- **Anti Teks Berlebih:** Setiap deskripsi maksimal 1 kalimat pendek. Tidak boleh ada paragraf panjang di halaman portal.
- Hilangkan menu yang tidak perlu (`Log In`, `Sign Up`, `Blog`, `About`, `Contact`).

## Aturan Kerja Agent
1. Ikuti spesifikasi di `SPEC.md` dan urutan di `TASKS.md`.
2. Ilustrasi hero dibuat dengan SVG inline sederhana yang rapi dan serasi (biru–putih–oranye), bukan link gambar eksternal.
3. Siapkan fallback tampilan logo yang rapi jika file gambar di `public/logos/` belum dimasukkan pengguna.
4. Setelah selesai, wajib jalankan `npx tsc --noEmit` dan `npm run build` hingga lolos 100% tanpa error.

## Struktur Folder Target
```text
belajar-it/
├── public/
│   └── logos/         # Tempat logo cpp.png, python.png, dll.
├── src/
│   ├── components/
│   │   ├── Navbar.tsx
│   │   ├── HeroBanner.tsx
│   │   ├── HeroIllustration.tsx
│   │   ├── FeatureCards.tsx
│   │   ├── CourseCard.tsx
│   │   └── Footer.tsx
│   ├── data/
│   │   └── courses.ts
│   ├── types/
│   │   └── course.ts
│   ├── App.tsx
│   └── main.tsx
└── vercel.json
```
