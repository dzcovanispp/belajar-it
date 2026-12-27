import { useState } from 'react'
import { courseCategories } from '../data/courses'
import type { CourseFilter } from '../types/course'

interface NavbarProps {
  filter: CourseFilter
  /** Klik link kategori: aktifkan filter itu lalu scroll ke daftar materi. */
  onSelectCategory: (filter: CourseFilter) => void
  /** Klik logo: reset filter/pencarian, lalu scroll mulus ke atas. */
  onResetView: () => void
}

/** Label pendek untuk layar HP kecil biar navbar tetap muat. */
const shortLabels: Record<CourseFilter, string> = {
  Semua: 'Semua',
  Pemrograman: 'Pemrograman',
  'Teknologi & Hardware': 'Hardware',
}

export default function Navbar({
  filter,
  onSelectCategory,
  onResetView,
}: NavbarProps) {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-white/10 bg-[#18163B]/80 backdrop-blur-md">
      <nav className="shell flex h-full items-center justify-between gap-3">
        {/* Kiri: logo + nama situs */}
        <a
          href="#top"
          onClick={onResetView}
          className="flex shrink-0 items-center gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white/95 p-1">
            {logoFailed ? (
              <span className="text-sm font-extrabold tracking-tight text-page">
                IT
              </span>
            ) : (
              <img
                src="/logo-belajar-it.png"
                alt="Logo Belajar IT"
                className="h-full w-full object-contain"
                onError={() => setLogoFailed(true)}
              />
            )}
          </span>
          <span className="hidden text-base font-bold tracking-tight text-ink min-[390px]:inline sm:text-[17px]">
            Belajar IT
          </span>
        </a>

        {/* Kanan: tautan teks kategori */}
        <div className="flex min-w-0 items-center gap-3 sm:gap-6">
          {courseCategories.map((category) => {
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => onSelectCategory(category)}
                aria-pressed={active}
                className={`relative shrink-0 whitespace-nowrap py-2 text-xs font-medium transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:text-sm ${
                  active ? 'text-ink' : 'text-muted hover:text-ink'
                }`}
              >
                <span className="hidden sm:inline">{category}</span>
                <span className="sm:hidden">{shortLabels[category]}</span>
                <span
                  aria-hidden="true"
                  className={`absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-gold transition-opacity duration-200 ease-out ${
                    active ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </button>
            )
          })}
        </div>
      </nav>
    </header>
  )
}
