import { Logo } from "../layout/Logo";

export function BotanicalMark() {
  return (
    <svg viewBox="0 0 190 110" className="h-full w-full" aria-hidden="true">
      <path d="M78 55C55 37 45 18 48 2c18 5 29 21 30 53Z" fill="#86a194" opacity=".42" />
      <path d="M81 55c-28-1-48 8-61 28 21 7 43-3 61-28Z" fill="#e7b98e" opacity=".32" />
      <path d="M88 59c-21 8-34 22-39 43 22-2 36-17 39-43Z" fill="#7e9b8e" opacity=".30" />
      <path d="M86 52c-18-20-23-39-14-52 16 10 21 28 14 52Z" fill="#d4a682" opacity=".28" />
      <path d="M92 56c24-8 44-4 60 12-18 14-41 10-60-12Z" fill="#86a194" opacity=".38" />
      <path d="M90 55C126 35 149 29 174 31" fill="none" stroke="#6f8e82" strokeWidth="4" strokeLinecap="round" opacity=".48" />
      <circle cx="23" cy="31" r="8" fill="#e3b384" opacity=".35" />
      <circle cx="19" cy="79" r="7" fill="#e7b98e" opacity=".42" />
      <circle cx="138" cy="29" r="5" fill="#86a194" opacity=".35" />
    </svg>
  );
}

export function NoiseToSignalGraphic() {
  return (
    <>
      <div className="absolute -left-2 top-0 h-full w-56 opacity-80">
        <BotanicalMark />
      </div>
      <div className="absolute -right-5 top-1/2 h-28 w-28 -translate-y-1/2 opacity-80">
        <Logo compact />
      </div>
    </>
  );
}
