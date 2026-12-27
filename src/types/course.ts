export type CourseCategory = 'Pemrograman' | 'Teknologi & Hardware'

export type CourseStatus = 'active' | 'coming-soon'

export interface Course {
  /** Slug unik untuk key React dan anchor. */
  id: string
  /** Judul materi yang tampil di kartu. */
  title: string
  /** Satu kalimat pendek saja. */
  description: string
  category: CourseCategory
  status: CourseStatus
  /** Link web materi. Wajib diisi untuk status `active`. */
  url?: string
  /** Path logo di folder public/logos. */
  logoPath?: string
  /** Label singkat pengganti logo kalau gambarnya belum ada. */
  fallbackLabel: string
}
