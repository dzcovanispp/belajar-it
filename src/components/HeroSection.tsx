import type { RefObject } from 'react'
import { Search, X } from 'lucide-react'
import { courseCategories } from '../data/courses'
import type { CourseFilter } from '../types/course'

interface HeroSectionProps {
  query: string
  onQueryChange: (value: string) => void
  filter: CourseFilter
  onFilterChange: (filter: CourseFilter) => void
  activeCount: number
  inputRef: RefObject<HTMLInputElement | null>
}

export default function HeroSection({
  query,
  onQueryChange,
  filter,
  onFilterChange,
  activeCount,
  inputRef,
}: HeroSectionProps) {
  return (
    <section className="hero-ambient relative overflow-hidden">
      {/* Subtle dot grid yang memudar mulus ke latar halaman */}
      <div className="hero-dots pointer-events-none absolute inset-0" aria-hidden="true" />

      <div className="shell relative flex flex-col items-center pb-7 pt-8 text-center sm:pb-8 sm:pt-10 lg:pt-12">
        <span
          className="fade-up inline-flex items-center gap-2 rounded-full border border-soft-strong bg-soft px-3 py-1 text-xs font-semibold text-soft-ink"
          style={{ animationDelay: '0ms' }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-brand" aria-hidden="true" />
          {activeCount} Materi Aktif · Gratis &amp; Tanpa Login
        </span>

        <h1
          className="fade-up mt-3 text-[30px] font-extrabold leading-tight tracking-tight text-ink sm:text-4xl lg:text-[42px]"
          style={{ animationDelay: '60ms' }}
        >
          Belajar IT dari Nol
        </h1>

        <p
          className="fade-up mt-2 text-sm text-muted sm:text-base"
          style={{ animationDelay: '120ms' }}
        >
          Pilih materi, baca singkat, langsung latihan.
        </p>

        {/* Bar pencarian */}
        <div
          className="fade-up relative mx-auto mt-5 w-full max-w-xl"
          style={{ animationDelay: '180ms' }}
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
            className="search-input h-12 w-full rounded-2xl border border-line bg-card pl-11 pr-11 text-sm text-ink shadow-[0_14px_34px_-28px_rgba(15,23,42,0.55)] outline-none transition-colors duration-200 ease-out placeholder:text-muted/70 focus:border-brand focus:ring-2 focus:ring-brand/20 sm:text-[15px]"
          />
          {query !== '' && (
            <button
              type="button"
              onClick={() => {
                onQueryChange('')
                inputRef.current?.focus()
              }}
              aria-label="Hapus pencarian"
              className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-muted transition-colors duration-200 ease-out hover:bg-page hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
            >
              <X className="h-4 w-4" strokeWidth={2.4} />
            </button>
          )}
        </div>

        {/* Pill filter kategori */}
        <div
          className="fade-up mt-4 flex flex-wrap items-center justify-center gap-2"
          style={{ animationDelay: '240ms' }}
        >
          {courseCategories.map((category) => {
            const active = filter === category
            return (
              <button
                key={category}
                type="button"
                onClick={() => onFilterChange(category)}
                aria-pressed={active}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 ${
                  active
                    ? 'bg-accent text-white shadow-sm'
                    : 'border border-line bg-card text-muted hover:border-brand/40 hover:text-brand'
                }`}
              >
                {category}
              </button>
            )
          })}
        </div>
      </div>
    </section>
  )
}
