import { useMemo, useState } from 'react'
import { Search, SearchX } from 'lucide-react'
import Navbar from './components/Navbar'
import HeroBanner from './components/HeroBanner'
import FeatureCards from './components/FeatureCards'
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

  return (
    <div id="top" className="flex min-h-screen flex-col">
      <Navbar />

      <div className="flex-1">
        <HeroBanner />
        <FeatureCards />

        <section id="materi" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-16 pt-14 sm:px-6 md:pt-20">
          <div className="mb-7 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
              Mau Belajar Apa Hari Ini?
            </h2>

            <div className="relative w-full md:max-w-xs">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Cari materi, misal: python"
                aria-label="Cari materi"
                className="w-full rounded-xl border border-line bg-card py-2.5 pl-10 pr-4 text-sm text-ink outline-none placeholder:text-muted/70 focus:border-brand-light focus:ring-2 focus:ring-soft"
              />
            </div>
          </div>

          <div className="mb-7 flex flex-wrap gap-2">
            {courseCategories.map((category) => {
              const active = filter === category
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setFilter(category)}
                  className={`rounded-full px-4 py-1.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-soft text-soft-ink'
                      : 'border border-line bg-card text-muted hover:text-brand'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>

          {filtered.length > 0 ? (
            <div className="grid gap-5 sm:gap-6 md:grid-cols-2">
              {filtered.map((course) => (
                <CourseCard key={course.id} course={course} />
              ))}
            </div>
          ) : (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line bg-card px-6 py-14 text-center">
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-soft text-soft-ink">
                <SearchX className="h-6 w-6" strokeWidth={2} />
              </span>
              <p className="text-base font-semibold text-ink">
                Materinya belum ketemu.
              </p>
              <p className="max-w-sm text-sm text-muted">
                Coba kata lain atau pilih kategori lain ya.
              </p>
              {isFiltering && (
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
              )}
            </div>
          )}
        </section>
      </div>

      <Footer />
    </div>
  )
}
