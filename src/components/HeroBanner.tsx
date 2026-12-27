import HeroIllustration from './HeroIllustration'

export default function HeroBanner() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand via-brand to-brand-light">
      {/* Aksen latar halus */}
      <div className="pointer-events-none absolute -left-24 -top-28 h-72 w-72 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-32 right-1/4 h-72 w-72 rounded-full bg-white/5" />

      <div className="relative mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 pb-36 pt-14 sm:px-6 md:flex-row md:items-center md:justify-between md:gap-10 md:pb-44 md:pt-20">
        <div className="max-w-xl text-center md:text-left">
          <h1 className="text-[34px] font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Belajar IT dari Nol
          </h1>
          <p className="mt-4 text-base text-white/85 sm:text-lg">
            Pilih materi, baca singkat, langsung latihan.
          </p>
          <a
            href="#materi"
            className="mt-7 inline-block rounded-xl bg-accent px-6 py-3 text-base font-semibold text-white shadow-lg shadow-black/10 transition-colors hover:bg-accent-hover"
          >
            Pilih Materi
          </a>
        </div>

        <div className="w-full max-w-[300px] shrink-0 sm:max-w-[380px] md:max-w-[420px]">
          <HeroIllustration />
        </div>
      </div>
    </section>
  )
}
