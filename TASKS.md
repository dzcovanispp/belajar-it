> **Ingat:** Kerjakan semua langkah hanya di dalam folder `belajar-it` (`./`). Jangan menyentuh folder proyek lain.

## Phase 1: Inisialisasi Proyek & Data Materi
- [x] Inisialisasi proyek Vite + React + TypeScript + Tailwind CSS + `lucide-react` di folder saat ini.
- [x] Konfigurasi palet warna Biru–Putih–Oranye lembut sesuai `AGENTS.md`.
- [x] Buat folder `public/logos/` (kosong siap diisi logo oleh pengguna).
- [x] Buat `vercel.json` agar siap deploy ke Vercel.
- [x] Buat tipe data di `src/types/course.ts` (`id`, `title`, `description`, `category`, `status`, `url`, `logoPath`, `fallbackLabel`).
- [x] Buat `src/data/courses.ts` berisi 2 materi aktif (link Vercel C++ dan Python sesuai `SPEC.md`) serta 2 materi `coming-soon`.

## Phase 2: Bangun UI Portal & Verifikasi
- [x] Buat `Navbar.tsx` yang bersih dan responsif di HP maupun desktop.
- [x] Buat `HeroBanner.tsx` (gradasi biru tenang, teks singkat, tombol oranye) + `HeroIllustration.tsx` (SVG inline rapi).
- [x] Buat `FeatureCards.tsx` (3 kartu putih melayang yang overlap rapi di batas bawah hero).
- [x] Buat `CourseCard.tsx` dengan penanganan fallback logo otomatis (`onError`) dan link terbuka di tab yang sama untuk materi aktif, serta tampilan rapi/nonaktif untuk `coming-soon`.
- [x] Rangkai seluruh halaman di `App.tsx` lengkap dengan kotak pencarian cepat, filter kategori, pesan ramah jika hasil pencarian kosong, dan `Footer.tsx`.
- [x] Cek responsivitas layar HP dan desktop (tidak ada overflow horizontal atau elemen bertumpuk).
- [x] Jalankan `npx tsc --noEmit` dan `npm run build`, pastikan lolos tanpa error.
