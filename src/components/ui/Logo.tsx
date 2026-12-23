interface LogoProps {
  theme?: 'dark' | 'light'
  size?: 'sm' | 'md'
}

export function Logo({ theme = 'dark', size = 'md' }: LogoProps) {
  const isDark = theme === 'dark'
  const iconBox = size === 'sm' ? 'h-8 w-8 rounded-lg' : 'h-9 w-9 rounded-xl'

  return (
    <span className="inline-flex items-center gap-3 group select-none">
      <span
        className={`${iconBox} relative flex items-center justify-center bg-[#0066FF] text-white shadow-[0_0_24px_rgba(0,102,255,0.45)] transition-transform duration-300 group-hover:scale-105`}
      >
        <svg
          viewBox="0 0 32 32"
          className="h-5 w-5"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <path
            d="M5.5 9.5L11 22.5L16 12.5L21 22.5L26.5 9.5"
            stroke="currentColor"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-tight ${
            isDark ? 'text-white' : 'text-[#050507]'
          }`}
        >
          WebNest<span className="text-[#0066FF]">.</span>
        </span>
        <span
          className={`font-mono text-[10px] uppercase tracking-[0.22em] mt-0.5 ${
            isDark ? 'text-zinc-400' : 'text-zinc-500'
          }`}
        >
          Studio
        </span>
      </span>
    </span>
  )
}
