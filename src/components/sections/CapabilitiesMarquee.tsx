import { CAPABILITY_MARQUEE } from '../../data/agencyData'

export function CapabilitiesMarquee() {
  const items = [...CAPABILITY_MARQUEE, ...CAPABILITY_MARQUEE]

  return (
    <div
      className="relative overflow-hidden bg-[#0D0E12] border-y border-white/10 py-4 select-none"
      aria-label="Core WordPress and digital agency capabilities"
    >
      <div className="animate-marquee items-center gap-8">
        {items.map((item, idx) => (
          <div key={`${item}-${idx}`} className="inline-flex items-center gap-8 shrink-0">
            <span className="font-mono text-xs sm:text-sm uppercase tracking-[0.2em] text-zinc-300">
              {item}
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-[#0066FF]" aria-hidden="true" />
          </div>
        ))}
      </div>
    </div>
  )
}
