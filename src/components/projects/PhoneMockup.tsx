import { Wifi } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface PhoneMockupProps {
  children: ReactNode;
  className?: string;
}

/**
 * Modern smartphone frame: metal rim, bezel, rounded screen, dynamic-island,
 * status bar (time / signal / Wi-Fi / battery), side buttons and home indicator.
 *
 * Everything is sized in `cqw` (container-width units), so the whole device — and the
 * app UI inside it — scales perfectly at any size. Give it a height; width follows the
 * 9:19.5 aspect ratio.
 */
export function PhoneMockup({ children, className }: PhoneMockupProps) {
  return (
    <div className={cn("relative aspect-[9/19.5] flex-none [container-type:inline-size]", className)}>
      {/* Side buttons */}
      <span aria-hidden="true" className="absolute -left-[1cqw] top-[16%] h-[4%] w-[1.4cqw] rounded-l-[0.6cqw] bg-zinc-600" />
      <span aria-hidden="true" className="absolute -left-[1cqw] top-[23%] h-[7%] w-[1.4cqw] rounded-l-[0.6cqw] bg-zinc-600" />
      <span aria-hidden="true" className="absolute -left-[1cqw] top-[32%] h-[7%] w-[1.4cqw] rounded-l-[0.6cqw] bg-zinc-600" />
      <span aria-hidden="true" className="absolute -right-[1cqw] top-[27%] h-[11%] w-[1.4cqw] rounded-r-[0.6cqw] bg-zinc-600" />

      {/* Metal rim */}
      <div className="absolute inset-0 rounded-[15cqw] bg-gradient-to-b from-zinc-500 via-zinc-700 to-zinc-800 p-[1cqw] shadow-[0_5cqw_9cqw_-2cqw_rgb(0_0_0/0.85),0_0_0_0.3cqw_rgb(255_255_255/0.12)_inset]">
        {/* Bezel */}
        <div className="relative h-full w-full overflow-hidden rounded-[14cqw] bg-black p-[2cqw]">
          {/* Screen */}
          <div className="relative h-full w-full overflow-hidden rounded-[12.2cqw] bg-bg text-white">
            <StatusBar />
            <span
              aria-hidden="true"
              className="absolute left-1/2 top-[2.6cqw] z-30 h-[7.4cqw] w-[26cqw] -translate-x-1/2 rounded-full bg-black"
            />
            {/* App content sits below the status bar */}
            <div className="absolute inset-x-0 bottom-0 top-[11cqw]">{children}</div>
            {/* Home indicator */}
            <span
              aria-hidden="true"
              className="absolute bottom-[2cqw] left-1/2 z-30 h-[1.2cqw] w-[30cqw] -translate-x-1/2 rounded-full bg-white/80"
            />
            {/* Glass reflection */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-40 bg-[linear-gradient(125deg,rgb(255_255_255/0.09),transparent_38%)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-20 flex h-[10.5cqw] items-center justify-between px-[8cqw] pt-[1.4cqw] text-[3.5cqw] font-semibold leading-none"
    >
      <span>9:41</span>
      <span className="flex items-center gap-[1.6cqw]">
        {/* Cellular signal */}
        <svg viewBox="0 0 18 12" className="h-[2.8cqw] w-auto" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="5.5" width="3" height="6.5" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <Wifi className="size-[3.8cqw]" strokeWidth={2.6} />
        {/* Battery */}
        <svg viewBox="0 0 27 13" className="h-[3cqw] w-auto">
          <rect x="0.5" y="0.5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" opacity="0.45" />
          <rect x="2" y="2" width="19" height="9" rx="2.2" fill="currentColor" />
          <path d="M24.5 4.5v4c.8-.3 1.5-1.2 1.5-2s-.7-1.7-1.5-2z" fill="currentColor" opacity="0.5" />
        </svg>
      </span>
    </div>
  );
}
