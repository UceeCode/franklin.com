import type { CSSProperties, ReactNode } from "react";

/**
 * An iPhone Pro-style device frame drawn in CSS (no Apple artwork).
 * Proportions follow the GlamHub storyboard's phone shell, scaled by --pw (the screen width).
 * The content area below the status bar keeps the app screenshots' 390:844 ratio.
 */
const u = (n: number) => `calc(var(--pw) * ${(n / 372).toFixed(4)})`;

const buttons: Array<{ top: number; h: number; side: "left" | "right" }> = [
  { top: 150, h: 34, side: "left" }, // action button
  { top: 215, h: 64, side: "left" }, // volume up
  { top: 295, h: 64, side: "left" }, // volume down
  { top: 240, h: 104, side: "right" }, // side button
  { top: 470, h: 70, side: "right" }, // camera control
];

export function IPhoneFrame({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div className={`relative shrink-0 ${className}`} style={{ width: `calc(${u(372)} + ${u(26)})` } as CSSProperties}>
      {buttons.map((b) => (
        <span
          key={`${b.side}-${b.top}`}
          aria-hidden
          className="absolute rounded-sm bg-gradient-to-b from-[#4d607c] to-[#26354b]"
          style={{ top: u(b.top), height: u(b.h), width: u(4), [b.side]: u(-3) }}
        />
      ))}
      {/* titanium band */}
      <div
        className="relative shadow-[0_40px_80px_-30px_rgba(0,0,0,0.7),0_8px_24px_rgba(0,0,0,0.18)]"
        style={{
          borderRadius: u(78),
          padding: u(3),
          background: "linear-gradient(145deg,#5b6f8c,#243349 45%,#4a5c77 80%,#2c3c55)",
        }}
      >
        {/* bezel */}
        <div className="bg-[#0a0a0c]" style={{ borderRadius: u(75), padding: u(10) }}>
          {/* screen */}
          <div className="relative overflow-hidden bg-[#fff]" style={{ borderRadius: u(62) }}>
            <div
              aria-hidden
              className="flex items-end justify-between bg-[#fff] font-semibold text-[#111]"
              style={{ height: u(52), padding: `0 ${u(34)} ${u(8)}`, fontSize: u(16) }}
            >
              <span className="tracking-tight">9:41</span>
              <span className="flex items-center" style={{ gap: u(6) }}>
                <svg viewBox="0 0 18 12" style={{ width: u(17), height: u(11) }}>
                  <rect x="0" y="8" width="3" height="4" rx="1" fill="currentColor" />
                  <rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor" />
                  <rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor" />
                  <rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor" />
                </svg>
                <svg viewBox="0 0 16 12" style={{ width: u(15), height: u(11) }}>
                  <path d="M8 2.2c2.3 0 4.4.9 6 2.4l1.2-1.3A10.2 10.2 0 0 0 8 .4 10.2 10.2 0 0 0 .8 3.3L2 4.6a8.5 8.5 0 0 1 6-2.4Zm0 3.6c1.3 0 2.5.5 3.5 1.3l1.2-1.3A7 7 0 0 0 8 4a7 7 0 0 0-4.7 1.8l1.2 1.3c1-.8 2.2-1.3 3.5-1.3Zm0 3.5c.5 0 1 .2 1.3.5L8 11.6 6.7 9.8c.3-.3.8-.5 1.3-.5Z" fill="currentColor" />
                </svg>
                <svg viewBox="0 0 27 13" style={{ width: u(25), height: u(12) }}>
                  <rect x=".5" y=".5" width="23" height="12" rx="3.6" fill="none" stroke="currentColor" opacity=".4" />
                  <rect x="2" y="2" width="20" height="9" rx="2.3" fill="currentColor" />
                  <rect x="24.6" y="4.3" width="2" height="4.4" rx="1" fill="currentColor" opacity=".5" />
                </svg>
              </span>
            </div>
            <div className="relative aspect-[390/844] overflow-hidden">{children}</div>
            {/* Dynamic Island */}
            <span
              aria-hidden
              className="absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-black"
              style={{ top: u(11), width: u(112), height: u(33) }}
            >
              <span
                className="absolute rounded-full bg-[radial-gradient(circle_at_35%_35%,#2b3a55,#0a0f1a)]"
                style={{ right: u(13), top: u(10.5), width: u(12), height: u(12) }}
              />
            </span>
            {/* home indicator */}
            <span
              aria-hidden
              className="absolute left-1/2 z-10 -translate-x-1/2 rounded-full bg-black/55"
              style={{ bottom: u(8), width: u(128), height: u(5) }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
