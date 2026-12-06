import type { ReactNode } from 'react';

const W = 340;
const H = 700;

/** A phone drawn in CSS. The screen inside is laid out at 340x700 and scaled, so every screen looks the same at any size. */
export function PhoneFrame({ children, scale = 1, label }: { children: ReactNode; scale?: number; label: string }) {
  return (
    <div
      role="img"
      aria-label={label}
      style={{ width: W * scale, height: H * scale }}
      className="relative shrink-0"
    >
      <div
        style={{ width: W, height: H, transform: `scale(${scale})`, transformOrigin: 'top left' }}
        className="absolute left-0 top-0 overflow-hidden rounded-[46px] border-[9px] border-navy bg-surface shadow-[0_30px_60px_-20px_rgba(15,23,42,0.35)]"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-2 z-20 h-[18px] w-[18px] -translate-x-1/2 rounded-full bg-navy" />
        <div className="flex h-full flex-col">{children}</div>
      </div>
    </div>
  );
}
