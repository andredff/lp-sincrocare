export function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-14 w-12 shrink-0">
        <svg viewBox="0 0 58 64" className="h-full w-full" aria-hidden="true">
          <path
            d="M30.5 54c-12-5.2-19-13.5-19-23.3 0-7.2 4.7-13 11.1-13 4.1 0 7.3 2.1 9.3 5.1"
            fill="none"
            stroke="#d2a47f"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path
            d="M31.1 54c11.8-5.2 18.5-13.7 18.5-23.2 0-7-4.5-12.8-10.8-12.8-4.5 0-8 2.6-9.8 6.3"
            fill="none"
            stroke="#7f9789"
            strokeWidth="6.5"
            strokeLinecap="round"
          />
          <path d="M26 10c0 3.1-2.2 5.3-5.2 5.3S16 13 16 10s2.2-5.2 4.9-5.2S26 7 26 10Z" fill="#d2a47f" />
          <path d="M42 8.5c0 2.5-1.8 4.3-4.3 4.3s-4.2-1.8-4.2-4.3 1.8-4.2 4.2-4.2S42 6 42 8.5Z" fill="#7f9789" opacity=".55" />
          <path d="M31 34c-4.4-6.3-9.6-8.1-13.5-5.1 4.3 1.2 7.3 4.9 8.8 10.6" fill="#eef2ef" />
          <path d="M31 34c4.8-6.8 10-8.6 14-5.7-4.5 1.4-7.9 5.4-9.4 11.2" fill="#eef2ef" />
        </svg>
      </div>
      {!compact && (
        <div className="leading-none">
          <div className="font-serif text-[31px] font-medium tracking-[0px] text-[var(--ink)]">SincroCare</div>
          <div className="mt-1 text-[11px] font-medium tracking-[0.015em] text-[var(--muted)]">Juntos, a cada passo.</div>
        </div>
      )}
    </div>
  );
}
