import { BookOpen, GraduationCap, Layers, Search } from 'lucide-react'

interface HeroBannerProps {
  query: string
  onQueryChange: (value: string) => void
  activeCount: number
  totalCount: number
}

const stats = [
  { label: 'Materi Aktif', icon: BookOpen },
  { label: 'Gratis', icon: GraduationCap },
  { label: 'Bertahap', icon: Layers },
]

export default function HeroBanner({
  query,
  onQueryChange,
  activeCount,
  totalCount,
}: HeroBannerProps) {
  return (
    <section className="hero-gradient relative overflow-hidden">
      {/* Pola titik halus + aksen lembut */}
      <div className="hero-dots pointer-events-none absolute inset-0 opacity-70" />
      <div className="pointer-events-none absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-brand-light/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 right-10 h-80 w-80 rounded-full bg-soft/10 blur-3xl" />

      <div className="shell relative grid gap-10 py-14 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-16 lg:py-20">
        {/* Kiri: judul, penjelasan, pencarian */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-semibold text-soft">
            Portal Belajar Teknologi
          </span>

          <h1 className="mt-5 text-[34px] font-extrabold leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
            Belajar IT dari Nol
          </h1>
          <p className="mt-4 text-base text-slate-300 sm:text-lg">
            Pilih materi, baca singkat, langsung latihan.
          </p>

          <div className="relative mt-7 max-w-xl">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
            <input
              type="search"
              value={query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Cari materi, misal: python"
              aria-label="Cari materi"
              className="w-full rounded-2xl border border-white/15 bg-card py-3.5 pl-12 pr-4 text-sm text-ink shadow-lg shadow-black/20 outline-none placeholder:text-muted/70 focus:border-brand-light focus:ring-2 focus:ring-brand-light/50 sm:text-base"
            />
          </div>
        </div>

        {/* Kanan: ringkasan jalur belajar */}
        <div className="rounded-3xl border border-white/12 bg-white/[0.07] p-6 backdrop-blur-sm sm:p-7">
          <div className="flex items-baseline justify-between gap-3">
            <p className="text-sm font-semibold text-white">Jalur Belajar</p>
            <span className="rounded-full bg-soft px-3 py-1 text-xs font-bold text-soft-ink">
              {totalCount} Materi
            </span>
          </div>

          <div className="mt-5 grid gap-3">
            {stats.map(({ label, icon: Icon }, index) => (
              <div
                key={label}
                className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.06] px-4 py-3"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-soft/15 text-soft">
                  <Icon className="h-4.5 w-4.5" strokeWidth={2.2} />
                </span>
                <span className="text-sm font-medium text-slate-100">
                  {index === 0 ? `${activeCount} ${label}` : label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
