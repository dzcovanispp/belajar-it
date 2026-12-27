import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SearchX } from 'lucide-react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import CourseCard from './components/CourseCard'
import Footer from './components/Footer'
import { courses } from './data/courses'
import type { Course, CourseFilter } from './types/course'

/** Pecah teks jadi kata kecil semua, biar "c++" tetap ketemu. */
function tokenize(text: string) {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter(Boolean)
}

/** Tiap kata yang diketik cukup cocok dengan awal salah satu kata di kartu. */
function matches(haystackTokens: string[], queryTokens: string[]) {
  return queryTokens.every((q) =>
    haystackTokens.some((word) => word.startsWith(q)),
  )
}

/** Sedang mengetik di input/textarea? Jangan rebut tombol `/`. */
function isTypingTarget(target: EventTarget | null) {
  if (!(target instanceof HTMLElement)) return false
  return (
    target.tagName === 'INPUT' ||
    target.tagName === 'TEXTAREA' ||
    target.tagName === 'SELECT' ||
    target.isContentEditable
  )
}

export default function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<CourseFilter>('Semua')
  const searchRef = useRef<HTMLInputElement>(null)

  const resetView = useCallback(() => {
    setQuery('')
    setFilter('Semua')
  }, [])

  const focusSearch = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
    searchRef.current?.focus({ preventScroll: true })
  }, [])

  /** Link kategori di navbar: kosongkan cari, aktifkan filter, scroll ke grid. */
  const selectFromNav = useCallback((category: CourseFilter) => {
    setQuery('')
    setFilter(category)
    document.getElementById('materi')?.scrollIntoView({ block: 'start' })
  }, [])

  // Pintasan keyboard `/` untuk fokus ke kotak cari.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) {
        return
      }
      if (isTypingTarget(event.target)) return
      event.preventDefault()
      focusSearch()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [focusSearch])

  const filtered = useMemo(() => {
    const queryTokens = tokenize(query)
    const inFilter = courses.filter(
      (course) => filter === 'Semua' || course.category === filter,
    )
    if (queryTokens.length === 0) return inFilter

    const searchable = (course: Course) =>
      tokenize(
        `${course.title} ${course.description} ${course.category} ${course.fallbackLabel}`,
      )

    // Kalau ada yang cocok di judul, cukup tampilkan itu biar hasilnya tidak bising.
    const titleHits = inFilter.filter((course) =>
      matches(tokenize(course.title), queryTokens),
    )
    if (titleHits.length > 0) return titleHits

    return inFilter.filter((course) =>
      matches(searchable(course), queryTokens),
    )
  }, [query, filter])

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar
        filter={filter}
        onSelectCategory={selectFromNav}
        onResetView={resetView}
      />

      <main className="flex-1">
        <HeroSection
          query={query}
          onQueryChange={setQuery}
          filter={filter}
          onFilterChange={setFilter}
          inputRef={searchRef}
        />

        <section
          id="materi"
          aria-label="Daftar materi"
          className="shell scroll-mt-16 pb-12 pt-8 sm:pb-14 sm:pt-10"
        >
          <p className="sr-only" aria-live="polite">
            {filtered.length} materi ditemukan
          </p>

          {filtered.length > 0 ? (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {filtered.map((course, index) => (
                <CourseCard key={course.id} course={course} index={index} />
              ))}
            </div>
          ) : (
            <div className="fade-up mx-auto flex max-w-md flex-col items-center gap-2.5 rounded-2xl border border-dashed border-white/15 bg-card px-6 py-10 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/10 text-chip-ink">
                <SearchX className="h-5 w-5" strokeWidth={2} />
              </span>
              <p className="text-base font-semibold text-ink">
                Materinya belum ketemu.
              </p>
              <p className="text-sm text-muted">
                Coba kata lain atau pilih kategori lain ya.
              </p>
              <button
                type="button"
                onClick={resetView}
                className="mt-1.5 rounded-xl bg-gold px-4 py-2 text-sm font-semibold text-page transition-colors duration-200 ease-out hover:bg-gold-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-page"
              >
                Reset Pencarian
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
