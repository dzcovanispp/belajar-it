import { Code2, Cpu, Network } from 'lucide-react'

/** Lencana ikon melayang di sekitar kartu kode. */
const chips = [
  {
    key: 'cpp',
    className: '-left-2 top-4',
    duration: '7.5s',
    delay: '0s',
    node: <span className="font-mono text-[12px] font-bold text-cpp">C++</span>,
  },
  {
    key: 'code',
    className: '-right-2 top-0',
    duration: '8.5s',
    delay: '0.9s',
    node: <Code2 className="h-4 w-4 text-ink" strokeWidth={2.2} />,
  },
  {
    key: 'net',
    className: '-right-3 top-[46%]',
    duration: '9s',
    delay: '1.6s',
    node: <Network className="h-4 w-4 text-cpp" strokeWidth={2.2} />,
  },
  {
    key: 'mcu',
    className: '-left-1 bottom-8',
    duration: '8s',
    delay: '0.4s',
    node: <Cpu className="h-4 w-4 text-gold" strokeWidth={2.2} />,
  },
  {
    key: 'py',
    className: 'bottom-0 right-6',
    duration: '7.8s',
    delay: '1.2s',
    node: <span className="font-mono text-[12px] font-bold text-gold">Py</span>,
  },
]

export default function HeroVisual() {
  return (
    <div
      className="fade-up relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[360px]"
      style={{ animationDelay: '180ms' }}
      aria-hidden="true"
    >
      {/* Semburat cahaya lembut di belakang kartu */}
      <div className="aura-pulse pointer-events-none absolute -inset-8 rounded-[3rem] bg-[radial-gradient(circle_at_50%_45%,rgba(96,165,250,0.22),rgba(124,58,237,0.16)_45%,transparent_72%)] blur-2xl" />

      {/* Titik cahaya dekoratif */}
      <span
        className="float-chip absolute left-6 top-1/2 h-1.5 w-6 rounded-full bg-cpp/40 blur-[6px]"
        style={{ animationDuration: '6.5s' }}
      />
      <span
        className="float-chip absolute right-10 top-6 h-1.5 w-1.5 rounded-full bg-gold/50 blur-[3px]"
        style={{ animationDuration: '5.2s', animationDelay: '1.4s' }}
      />

      {/* Lencana ikon mengambang */}
      {chips.map((chip) => (
        <span
          key={chip.key}
          className={`float-chip absolute z-10 inline-flex h-10 min-w-10 items-center justify-center rounded-xl border border-white/15 bg-white/[0.09] px-2.5 shadow-[0_12px_26px_-16px_rgba(0,0,0,0.9)] backdrop-blur-md ${chip.className}`}
          style={{ animationDuration: chip.duration, animationDelay: chip.delay }}
        >
          {chip.node}
        </span>
      ))}

      {/* Kartu kode mini berbingkai gradasi emas-biru tipis */}
      <div className="code-frame relative mx-auto w-[272px] rounded-2xl bg-gradient-to-br from-gold/85 via-cpp/40 to-violet-400/70 p-[1.5px] shadow-[0_34px_60px_-32px_rgba(0,0,0,0.85)]">
        <div className="overflow-hidden rounded-[calc(1rem-1.5px)] bg-code-bg">
          {/* Bar judul ala editor */}
          <div className="flex items-center gap-2 border-b border-white/10 px-3.5 py-2.5">
            <span className="h-2 w-2 rounded-full bg-white/25" />
            <span className="h-2 w-2 rounded-full bg-white/20" />
            <span className="h-2 w-2 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-[11px] font-medium text-code-dim">
              main.cpp / main.py
            </span>
          </div>

          <div className="grid px-4 py-3.5 font-mono text-[11.5px] leading-[1.7]">
            {/* Cuplikan C++ */}
            <div className="snippet-a col-start-1 row-start-1 whitespace-pre text-code-ink">
              <div>
                <span className="text-code-num">#include</span> &lt;iostream&gt;
              </div>
              <div>
                <span className="text-code-kw">int</span> main() {'{'}
              </div>
              <div>
                {'  '}std::cout &lt;&lt;{' '}
                <span className="text-code-str">"Halo, IoT!"</span>;
              </div>
              <div>
                {'  '}
                <span className="text-code-kw">return</span> 0;
              </div>
              <div>{'}'}</div>
            </div>

            {/* Cuplikan Python */}
            <div className="snippet-b col-start-1 row-start-1 whitespace-pre text-code-ink">
              <div>
                suhu = <span className="text-code-num">27.5</span>
              </div>
              <div>
                <span className="text-code-kw">if</span> suhu &gt;{' '}
                <span className="text-code-num">30</span>:
              </div>
              <div>
                {'    '}print(<span className="text-code-str">"Panas!"</span>)
              </div>
              <div>
                print(<span className="text-code-str">"Sistem siap"</span>)
              </div>
              <div className="text-code-dim"># cek sensor</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
