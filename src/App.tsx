import { useMemo, useState } from 'react'
import { SearchX } from 'lucide-react'
import Navbar from './components/Navbar'
import HeroBanner from './components/HeroBanner'
import CourseCard from './components/CourseCard'
import Footer from './components/Footer'
import { courses, courseCategories } from './data/courses'
import type { Course, CourseCategory } from './types/course'

type Filter = 'Semua' | CourseCategory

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

export default function App() {
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<Filter>('Semua')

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

  const isFiltering = query.trim() !== '' || filter !== 'Semua'
  const activeCount = courses.filter((course) => course.status === 'active').length

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar />

      <main className="flex-1">
        <HeroBanner
          query={query}
          onQueryChange={setQuery}
          activeCount={activeCount}
          totalCount={courses.length}
        />

        <section
          id="materi"
          className="shell scroll-mt-20 py-12 sm:py-14 lg:py-16"
        >
          <div className="flex flex-col gap-5 border-b border-line pb-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">
                Jelajahi Materi
              </h2>
              <p className="mt-1.5 text-sm text-muted">
                Pilih kategori, lalu mulai dari yang paling kamu butuhkan.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {courseCategories.map((category) => {
                const active = filter === category
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setFilter(category)}
                    aria-pressed={active}
                    className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                      active
                        ? 'bg-soft text-soft-ink'
                        : 'border border-line bg-card text-muted hover:border-brand-light/50 hover:text-brand'
                    }`}
                  >
                    {category}
                  </button>
                )
              })}
            </div>
          </div>

          <div className="mt-7 flex items-center justify-between gap-3">
            <p className="text-sm font-medium text-muted">
              {filtered.length} materi
              {filter !== 'Semua' ? ` · ${filter}` : ''}
            </p>
            {isFiltering && (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setFilter('Semua')
                }}
                className="text-sm font-semibold text-accent transition-colors hover:text-accent-hover"
              >
                Reset filter
              </button>
            )}
          </div>

          {filtered.length > 0 ? (
            <div className="mt-5 grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4">
              {filtered.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="mt-5 flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line bg-card px-6 py-14 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-soft text-soft-ink">
                <SearchX className="h-6 w-6" strokeWidth={2} />
              </span>
              <p className="text-base font-semibold text-ink">
                Materinya belum ketemu.
              </p>
              <p className="max-w-sm text-sm text-muted">
                Coba kata lain atau pilih kategori lain ya.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  setFilter('Semua')
                }}
                className="mt-1 rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
              >
                Lihat semua materi
              </button>
            </div>
          )}
        </section>
      </main>

      <Footer />
    </div>
  )
}
