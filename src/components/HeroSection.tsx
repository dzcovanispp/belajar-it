import type { RefObject } from 'react'
import { Search, X } from 'lucide-react'
import HeroVisual from './HeroVisual'
import { courseCategories } from '../data/courses'
import type { CourseFilter } from '../types/course'

interface HeroSectionProps {
  query: string
  onQueryChange: (value: string) => void
  filter: CourseFilter
  onFilterChange: (filter: CourseFilter) => void
  inputRef: RefObject<HTMLInputElement | null>
}

export default function HeroSection({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  inputRef,
}: HeroSectionProps) {
  return (
    <section className="hero-ambient relative overflow-hidden">
      {/* Subtle dot grid yang memudar mulus ke latar halaman */}
      <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative grid items-center gap-10 pb-4 pt-10 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:gap-12 lg:pb-6">
        {/* Sisi kiri: fokus aksi */}
        <div className="min-w-0">
          <h1
            className="fade-up text-[32px] font-extrabold leading-[1.1] tracking-tight text-ink sm:text-[42px] lg:text-[52px]"
            style={{ animationDelay: '0ms' }}
          >
            Belajar IT dari Nol
          </h1>

          <p
            className="fade-up mt-3 text-[15px] text-muted sm:text-base"
            style={{ animationDelay: '70ms' }}
          >
            Pilih materi, baca singkat, langsung latihan.
          </p>

          {/* Kotak pencarian utama */}
          <div
            className="fade-up relative mt-6 w-full max-w-xl"
            style={{ animationDelay: '140ms' }}
          >
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-[18px] w-[18px] -translate-y-1/2 text-muted"
              strokeWidth={2.2}
              aria-hidden="true"
            />
            <input
              ref={inputRef}
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Escape') {
                  event.preventDefault()
                  onQueryChange('')
                }
              }}
              placeholder="Cari materi, misal: c++, python, jaringan..."
              aria-label="Cari materi"
              className="search-input h-12 w-full rounded-2xl border border-white/15 bg-white/10 pl-11 pr-11 text-sm text-ink shadow-[0_18px_40px_-30px_rgba(0,0,0,0.9)] outline-none transition-colors duration-200 ease-out placeholder:text-muted/80 focus:border-gold focus:bg-white/[0.13] focus:ring-2 focus:ring-gold/25 sm:text-[15px]"
            />
            {query !== '' && (
              <button
                type="button"
                onClick={() => {
                  onQueryChange('')
                  inputRef.current?.focus()
                }}
                aria-label="Hapus pencarian"
                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors duration-200 ease-out hover:bg-white/10 hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
              >
                <X className="h-4 w-4" strokeWidth={2.4} />
              </button>
            )}
          </div>

          {/* Pill filter kategori */}
          <div
            className="fade-up mt-4 flex flex-wrap items-center gap-2"
            style={{ animationDelay: '210ms' }}
          >
            {courseCategories.map((category) => {
              const active = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => onFilterChange(category)}
                  aria-pressed={active}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                    active
                      ? 'bg-gold text-page shadow-[0_10px_24px_-14px_rgba(247,201,72,0.9)] hover:bg-gold-hover'
                      : 'border border-white/15 bg-white/[0.07] text-pill-idle hover:border-gold/60 hover:text-ink'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        {/* Sisi kanan: visual ekosistem IT */}
        <HeroVisual />
      </div>

      {/* Wave divider mulus menyatu ke latar #161436 */}
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        className="relative block h-12 w-full fill-page sm:h-16"
        aria-hidden="true"
      >
        <path d="M0,44 C180,80 360,14 560,30 C760,46 900,90 1120,66 C1260,51 1370,48 1440,58 L1440,90 L0,90 Z" />
      </svg>
    </section>
  )
}
