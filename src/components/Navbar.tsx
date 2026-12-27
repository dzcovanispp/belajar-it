import { useState } from 'react'
import { Search } from 'lucide-react'
import { quickLinks } from '../data/courses'

interface NavbarProps {
  /** Klik logo: reset filter/pencarian, lalu scroll mulus ke atas. */
  onResetView: () => void
  /** Klik tombol cari cepat (atau tekan `/`): fokus ke kotak cari di hero. */
  onFocusSearch: () => void
}

const quickLinkClass =
  'inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium text-muted transition-colors duration-200 ease-out hover:bg-soft hover:text-soft-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40'

export default function Navbar({ onResetView, onFocusSearch }: NavbarProps) {
  const [logoFailed, setLogoFailed] = useState(false)

  return (
    <header className="sticky top-0 z-50 h-14 border-b border-line bg-white/85 backdrop-blur-md">
      <nav className="shell grid h-full grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-3">
        {/* Kiri: logo + nama situs */}
        <a
          href="#top"
          onClick={onResetView}
          className="flex shrink-0 items-center justify-self-start gap-2.5 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center sm:h-10 sm:w-10">
            {logoFailed ? (
              <span className="text-sm font-extrabold tracking-tight text-brand">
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
          <span className="text-[17px] font-bold tracking-tight text-ink">
            Belajar IT
          </span>
        </a>

        {/* Tengah: pintasan 1-klik ke materi aktif (tab yang sama) */}
        <div className="hidden items-center gap-1 justify-self-center rounded-full border border-line bg-card p-1 md:flex">
          {quickLinks.map((link, index) => (
            <a key={link.url} href={link.url} className={quickLinkClass}>
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  index === 0 ? 'bg-cpp' : 'bg-py-amber'
                }`}
                aria-hidden="true"
              />
              {link.label}
            </a>
          ))}
        </div>

        {/* Kanan: tombol cari cepat dengan pintasan `/` */}
        <button
          type="button"
          onClick={onFocusSearch}
          aria-label="Cari cepat"
          title="Cari cepat (tekan /)"
          className="inline-flex h-10 shrink-0 items-center justify-self-end gap-2 rounded-full border border-line bg-card px-3 text-sm font-medium text-muted transition-colors duration-200 ease-out hover:border-brand/50 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40"
        >
          <Search className="h-4 w-4" strokeWidth={2.2} />
          <span className="hidden sm:inline">Cari...</span>
          <kbd className="rounded border border-line bg-page px-1.5 py-0.5 font-sans text-[11px] font-semibold leading-none text-muted">
            /
          </kbd>
        </button>
      </nav>
    </header>
  )
}
