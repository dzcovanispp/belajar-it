import { useState } from 'react'
import { ArrowRight, Clock, Network, Cpu } from 'lucide-react'
import type { Course } from '../types/course'

interface CourseCardProps {
  course: Course
}

const fallbackIcons: Record<string, typeof Network> = {
  NET: Network,
  IoT: Cpu,
}

export default function CourseCard({ course }: CourseCardProps) {
  const [logoFailed, setLogoFailed] = useState(false)
  const isActive = course.status === 'active'
  const showLogo = Boolean(course.logoPath) && !logoFailed
  const FallbackIcon = fallbackIcons[course.fallbackLabel] ?? null

  return (
    <article
      className={`flex h-full flex-col gap-4 rounded-2xl border border-line bg-card p-5 shadow-[0_8px_24px_-18px_rgba(30,41,59,0.25)] sm:p-6 ${
        isActive ? '' : 'border-dashed bg-card/70'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-line bg-soft">
          {showLogo ? (
            <img
              src={course.logoPath}
              alt={`Logo ${course.title}`}
              className="h-full w-full object-contain p-2.5"
              loading="lazy"
              onError={() => setLogoFailed(true)}
            />
          ) : FallbackIcon ? (
            <FallbackIcon className="h-7 w-7 text-soft-ink" strokeWidth={2} />
          ) : (
            <span className="text-sm font-extrabold tracking-tight text-soft-ink">
              {course.fallbackLabel}
            </span>
          )}
        </div>

        <span className="rounded-full bg-soft px-3 py-1 text-xs font-semibold text-soft-ink">
          {course.category}
        </span>
      </div>

      <div className="flex-1">
        <h3 className="text-lg font-bold tracking-tight text-ink">
          {course.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {course.description}
        </p>
      </div>

      {isActive && course.url ? (
        <a
          href={course.url}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover sm:w-auto sm:self-start"
        >
          Mulai Belajar
          <ArrowRight className="h-4 w-4" strokeWidth={2.4} />
        </a>
      ) : (
        <span className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-line bg-page px-4 py-2.5 text-sm font-semibold text-muted sm:w-auto sm:self-start">
          <Clock className="h-4 w-4" strokeWidth={2.2} />
          Segera Hadir
        </span>
      )}
    </article>
  )
}
