export type CourseCategory = 'Pemrograman' | 'Teknologi & Hardware'

/** Filter pill: semua kategori atau salah satu kategori. */
export type CourseFilter = 'Semua' | CourseCategory

export type CourseStatus = 'active' | 'coming-soon'

/** Warna DNA hover kartu, diatur dari data. */
export type CourseAccent = 'cpp' | 'python' | 'neutral'

export interface Course {
  /** Slug unik untuk key React dan anchor. */
  id: string
  /** Judul materi yang tampil di kartu. */
  title: string
  /** Satu kalimat pendek saja. */
  description: string
  category: CourseCategory
  status: CourseStatus
  /** Warna border/glow saat kartu di-hover. */
  accent: CourseAccent
  /** Info ringkas 1 baris di footer kartu aktif, misal "8 Bagian · Pemula". */
  meta?: string
  /** Link web materi. Wajib diisi untuk status `active`. */
  url?: string
  /** Path logo di folder public/logos. */
  logoPath?: string
  /** Label singkat pengganti logo kalau gambarnya belum ada. */
  fallbackLabel: string
}
