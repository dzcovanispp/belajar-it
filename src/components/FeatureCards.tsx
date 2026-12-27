import { BookOpen, PencilLine, Gift } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Feature {
  title: string
  description: string
  icon: LucideIcon
}

const features: Feature[] = [
  {
    title: 'Bahasa Santai',
    description: 'Dijelaskan pelan dari paling dasar.',
    icon: BookOpen,
  },
  {
    title: 'Langsung Latihan',
    description: 'Tiap materi punya soal cek paham.',
    icon: PencilLine,
  },
  {
    title: 'Gratis & Rapi',
    description: 'Bebas pilih topik kapan saja.',
    icon: Gift,
  },
]

export default function FeatureCards() {
  return (
    <div className="relative z-10 mx-auto -mt-24 grid max-w-6xl gap-5 px-4 sm:px-6 md:-mt-28 md:grid-cols-3">
      {features.map(({ title, description, icon: Icon }) => (
        <div
          key={title}
          className="flex items-start gap-4 rounded-2xl border border-line bg-card p-5 shadow-[0_10px_30px_-14px_rgba(30,41,59,0.18)]"
        >
          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-soft text-soft-ink">
            <Icon className="h-5 w-5" strokeWidth={2.2} />
          </span>
          <div className="min-w-0">
            <h2 className="text-base font-semibold text-ink">{title}</h2>
            <p className="mt-1 text-sm text-muted">{description}</p>
          </div>
        </div>
      ))}
    </div>
  )
}
