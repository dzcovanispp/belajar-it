import { useState } from 'react'

const navLinkClass =
  'text-sm font-medium text-muted transition-colors hover:text-accent'

export default function Navbar() {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-card/90 backdrop-blur">
      <nav className="shell flex items-center justify-between gap-3 py-3">
        <a href="#top" className="flex items-center gap-2.5">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-line bg-card">
            {logoFailed ? (
              <span className="text-sm font-extrabold tracking-tight text-brand">
                IT
              </span>
            ) : (
              <img
                src="/logo-belajar-it.png"
                alt="Logo Belajar IT"
                className="h-full w-full object-contain p-1"
                onError={() => setLogoFailed(true)}
              />
            )}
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
            Jelajahi Materi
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
