interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  theme?: 'dark' | 'light'
  align?: 'left' | 'center'
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  theme = 'dark',
  align = 'left',
}: SectionHeadingProps) {
  const isDark = theme === 'dark'
  const alignClasses = align === 'center' ? 'mx-auto text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col max-w-3xl ${alignClasses}`}>
      <div
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.18em] mb-5 border ${
          isDark
            ? 'bg-white/[0.04] border-white/10 text-[#2E85FF]'
            : 'bg-[#EBF3FF] border-[#0066FF]/20 text-[#0066FF]'
        }`}
      >
        <span className="h-1.5 w-1.5 rounded-full bg-[#0066FF]" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2
        className={`text-3xl sm:text-4xl lg:text-[2.85rem] font-bold leading-[1.1] tracking-tight ${
          isDark ? 'text-white' : 'text-[#050507]'
        }`}
      >
        {title}
      </h2>
      {description && (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-zinc-400' : 'text-zinc-600'
          }`}
        >
          {description}
        </p>
      )}
    </div>
  )
}
