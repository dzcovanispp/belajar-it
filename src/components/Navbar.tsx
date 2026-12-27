import { BookOpen } from 'lucide-react'

const navLinkClass =
  'text-sm font-medium text-muted transition-colors hover:text-brand'

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-card/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-soft text-soft-ink">
            <BookOpen className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <span className="text-[17px] font-bold tracking-tight text-ink">
            Belajar IT
          </span>
        </a>

        <div className="flex items-center gap-4 sm:gap-7">
          <a href="#top" className={`${navLinkClass} hidden sm:inline`}>
            Beranda
          </a>
          <a href="#materi" className={`${navLinkClass} hidden sm:inline`}>
            Daftar Materi
          </a>
          <a
            href="#materi"
            className="rounded-xl bg-accent px-3.5 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-accent-hover sm:px-4"
          >
            Mulai Belajar
          </a>
        </div>
      </nav>
    </header>
  )
}
