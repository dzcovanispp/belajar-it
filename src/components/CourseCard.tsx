import { useState } from 'react'
import { ArrowRight, Clock, Cpu, Network, type LucideIcon } from 'lucide-react'
import type { Course } from '../types/course'

interface CourseCardProps {
  course: Course
  /** Urutan kartu untuk jeda animasi masuk (stagger). */
  index?: number
}

const fallbackIcons: Record<string, LucideIcon> = {
  NET: Network,
  IoT: Cpu,
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const [logoFailed, setLogoFailed] = useState(false)
  const isActive = course.status === 'active'
  const showLogo = Boolean(course.logoPath) && !logoFailed
  const FallbackIcon = fallbackIcons[course.fallbackLabel] ?? null
  const delay = `${300 + index * 60}ms`

  const body = (
    <>
      <div className="flex items-start justify-between gap-3">
        <div className="flex h-14 w-14 shrink-0 items-center justify-center">
          {showLogo ? (
            <img
              src={course.logoPath}
              alt={`Logo ${course.title}`}
              className="h-full w-full object-contain"
              onError={() => setLogoFailed(true)}
            />
          ) : FallbackIcon ? (
            <FallbackIcon className="h-7 w-7 text-brand" strokeWidth={2} />
          ) : (
            <span className="text-lg font-extrabold tracking-tight text-brand">
              {course.fallbackLabel}
            </span>
          )}
        </div>

        <span
          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${
            isActive
              ? 'border border-soft-strong bg-soft text-soft-ink'
              : 'border border-line bg-page text-muted'
          }`}
        >
          {course.category}
        </span>
      </div>

      <div className="flex-1">
        <h3
          className={`text-lg font-bold tracking-tight ${
            isActive ? 'text-ink' : 'text-muted'
          }`}
        >
          {course.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {course.description}
        </p>
      </div>
    </>
  )

  if (isActive && course.url) {
    return (
      <a
        href={course.url}
        data-accent={course.accent}
        style={{ animationDelay: delay }}
        className="fade-up course-card group flex h-full flex-col gap-4 rounded-2xl border border-line bg-card p-5 transition duration-200 ease-out hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/40 sm:p-6"
      >
        {body}

        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="text-xs font-medium text-muted">{course.meta}</span>
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent transition-colors duration-200 ease-out group-hover:text-accent-hover">
            Mulai Belajar
            <ArrowRight
              className="card-arrow h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-1"
              strokeWidth={2.4}
            />
          </span>
        </div>
      </a>
    )
  }

  return (
    <article
      data-accent={course.accent}
      aria-disabled="true"
      style={{ animationDelay: delay }}
      className="fade-up course-card flex h-full flex-col gap-4 rounded-2xl border border-dashed border-line bg-page p-5 opacity-90 sm:p-6"
    >
      {body}

      <div className="mt-auto flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
          <Clock className="h-4 w-4" strokeWidth={2.2} />
          Segera Hadir
        </span>
      </div>
    </article>
  )
}
