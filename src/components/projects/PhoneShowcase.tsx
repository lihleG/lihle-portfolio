"use client";

import { Bell, Home, Search, User } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { PhoneMockup } from "@/components/projects/PhoneMockup";
import type { PreviewVariant } from "@/data/projects";
import { cn } from "@/lib/utils";

type Kind = "services" | "food";

interface PhoneShowcaseProps {
  variant: PreviewVariant;
  name: string;
  /** Real screenshots (paths in /public). When present they replace the illustrative screens. */
  images?: string[];
}

const SCREEN_COUNT = 3;
const accentFill = "bg-[color-mix(in_srgb,var(--a)_55%,transparent)]";
const soft = "bg-white/[0.07]";

/**
 * Three phones, each showing a different screen; every few seconds the screens
 * rotate with a smooth cross-fade. Illustrative screens are deliberately
 * feature-neutral (layout only) — real screenshots can be supplied via `project.screens`.
 */
export function PhoneShowcase({ variant, name, images }: PhoneShowcaseProps) {
  const reduce = useReducedMotion();
  const kind: Kind = variant === "food-app" ? "food" : "services";
  const real = images && images.length > 0 ? images : null;
  const count = real ? real.length : SCREEN_COUNT;
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce || count < 2) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 3600);
    return () => window.clearInterval(id);
  }, [reduce, count]);

  const phones = [
    { offset: 1, wrap: "z-0 h-[74%] -rotate-[7deg] translate-y-[4%] opacity-95", float: 0.6 },
    { offset: 0, wrap: "z-10 h-[90%]", float: 0 },
    { offset: 2, wrap: "z-0 h-[74%] rotate-[7deg] translate-y-[4%] opacity-95", float: 1.2 },
  ] as const;

  return (
    <div
      role="img"
      aria-label={
        real
          ? `${name} mobile app screens inside smartphone mockups`
          : `Illustrative smartphone mockups for ${name}. Real screenshots will replace these.`
      }
      className="absolute inset-0 flex items-center justify-center pt-[1%]"
    >
      {phones.map((p, i) => (
        <div key={i} className={cn("relative -mx-[2.6%] flex-none", p.wrap)}>
          <motion.div
            className="h-full"
            animate={reduce ? undefined : { y: ["0%", "-2.2%", "0%"] }}
            transition={{ duration: 6, ease: "easeInOut", repeat: Infinity, delay: p.float }}
          >
            <PhoneMockup className="h-full">
              {Array.from({ length: count }).map((_, s) => {
                const active = (tick + p.offset) % count === s;
                return (
                  <div
                    key={s}
                    aria-hidden="true"
                    className="absolute inset-0 transition-opacity duration-700 ease-out"
                    style={{ opacity: active ? 1 : 0 }}
                  >
                    {real ? (
                      <Image
                        src={real[s] ?? ""}
                        alt=""
                        fill
                        sizes="(min-width: 1024px) 18vw, 30vw"
                        className="object-cover object-top"
                      />
                    ) : (
                      <IllustrativeScreen index={s} kind={kind} name={name} />
                    )}
                  </div>
                );
              })}
            </PhoneMockup>
          </motion.div>
        </div>
      ))}
    </div>
  );
}

/* ── Illustrative, layout-only app screens ─────────────────── */

function IllustrativeScreen({ index, kind, name }: { index: number; kind: Kind; name: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden">
      {index === 0 ? <BrowseScreen kind={kind} name={name} /> : null}
      {index === 1 ? <DetailScreen kind={kind} /> : null}
      {index === 2 ? <ListScreen kind={kind} /> : null}
      <TabBar active={index} />
    </div>
  );
}

function BrowseScreen({ kind, name }: { kind: Kind; name: string }) {
  return (
    <div className="flex h-full flex-col gap-[3.2cqw] px-[5.5cqw] pt-[2cqw]">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[3cqw] text-white/45">Welcome</p>
          <p className="text-[5.4cqw] font-semibold leading-tight">{name}</p>
        </div>
        <span className="grid size-[9.5cqw] place-items-center rounded-full bg-white/10">
          <Bell className="size-[4.4cqw]" />
        </span>
      </div>

      <div className="flex items-center gap-[2cqw] rounded-[3.2cqw] bg-white/[0.08] px-[3.2cqw] py-[2.8cqw]">
        <Search className="size-[4cqw] text-white/50" />
        <span className="text-[3.4cqw] text-white/40">Search</span>
      </div>

      <div className="flex gap-[2cqw]">
        {[18, 14, 16, 12].map((w, i) => (
          <span
            key={i}
            className={cn("h-[6.4cqw] rounded-full", i === 0 ? accentFill : soft)}
            style={{ width: `${w}cqw` }}
          />
        ))}
      </div>

      {kind === "food" ? (
        <div className="flex flex-col gap-[2.6cqw]">
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex gap-[3cqw] rounded-[3.4cqw] bg-white/[0.05] p-[2.4cqw]">
              <span
                className={cn("size-[17cqw] flex-none rounded-[2.6cqw]", i === 0 ? accentFill : soft)}
                style={i === 0 ? undefined : { opacity: 1 - i * 0.18 }}
              />
              <div className="flex flex-1 flex-col justify-center gap-[1.8cqw]">
                <span className="h-[2.6cqw] w-[70%] rounded-full bg-white/25" />
                <span className="h-[2cqw] w-[45%] rounded-full bg-white/12" />
                <span className="h-[2cqw] w-[30%] rounded-full bg-[color-mix(in_srgb,var(--a)_60%,transparent)]" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-[2.6cqw]">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col gap-[2cqw] rounded-[3.4cqw] bg-white/[0.05] p-[2.6cqw]">
              <span className={cn("h-[20cqw] rounded-[2.6cqw]", i === 1 ? accentFill : soft)} />
              <span className="h-[2.4cqw] w-[80%] rounded-full bg-white/25" />
              <span className="h-[2cqw] w-[50%] rounded-full bg-white/12" />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function DetailScreen({ kind }: { kind: Kind }) {
  return (
    <div className="flex h-full flex-col gap-[3.4cqw]">
      <div className="relative h-[46cqw] flex-none bg-[linear-gradient(160deg,color-mix(in_srgb,var(--a)_65%,transparent),rgb(255_255_255/0.04))]">
        <span className="absolute -bottom-[7cqw] left-[5.5cqw] size-[16cqw] rounded-full border-[1cqw] border-bg bg-white/15" />
      </div>
      <div className="mt-[6cqw] flex flex-col gap-[2.4cqw] px-[5.5cqw]">
        <span className="h-[4cqw] w-[58%] rounded-full bg-white/35" />
        <span className="h-[2.6cqw] w-[38%] rounded-full bg-white/15" />
        <div className="mt-[1cqw] flex gap-[2cqw]">
          {[16, 20, 14].map((w, i) => (
            <span key={i} className={cn("h-[5.6cqw] rounded-full", i === 0 ? accentFill : soft)} style={{ width: `${w}cqw` }} />
          ))}
        </div>
        <div className="mt-[1cqw] flex flex-col gap-[1.8cqw]">
          {[92, 86, 70].map((w, i) => (
            <span key={i} className="h-[2cqw] rounded-full bg-white/12" style={{ width: `${w}%` }} />
          ))}
        </div>
        {kind === "food" ? (
          <div className="mt-[1cqw] flex gap-[2.4cqw]">
            {[0, 1].map((i) => (
              <span key={i} className={cn("h-[18cqw] flex-1 rounded-[3cqw]", i === 0 ? accentFill : soft)} />
            ))}
          </div>
        ) : null}
        <span className={cn("mt-[2cqw] h-[10cqw] w-full rounded-[3.4cqw]", accentFill)} />
      </div>
    </div>
  );
}

function ListScreen({ kind }: { kind: Kind }) {
  return (
    <div className="flex h-full flex-col gap-[3cqw] px-[5.5cqw] pt-[2cqw]">
      <span className="h-[4.4cqw] w-[40%] rounded-full bg-white/35" />
      <div className="flex flex-col gap-[2.4cqw]">
        {[0, 1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-[3cqw] rounded-[3.4cqw] bg-white/[0.05] p-[2.6cqw]">
            <span
              className={cn(
                "flex-none bg-white/12",
                kind === "services" ? "size-[11cqw] rounded-full" : "size-[11cqw] rounded-[2.6cqw]",
                i === 0 && accentFill,
              )}
            />
            <div className="flex flex-1 flex-col gap-[1.6cqw]">
              <span className="h-[2.6cqw] w-[62%] rounded-full bg-white/25" />
              <span className="h-[2cqw] w-[40%] rounded-full bg-white/12" />
            </div>
            <span className={cn("h-[5cqw] w-[11cqw] flex-none rounded-full", i === 0 ? accentFill : soft)} />
          </div>
        ))}
      </div>
    </div>
  );
}

function TabBar({ active }: { active: number }) {
  const icons = [Home, Search, Bell, User];
  return (
    <div className="absolute inset-x-[4cqw] bottom-[6.5cqw] z-10 flex items-center justify-around rounded-full border border-white/10 bg-black/55 py-[2.2cqw] backdrop-blur">
      {icons.map((Icon, i) => (
        <span
          key={i}
          className={cn(
            "grid size-[8.6cqw] place-items-center rounded-full",
            i === active ? "bg-[color-mix(in_srgb,var(--a)_70%,transparent)] text-white" : "text-white/45",
          )}
        >
          <Icon className="size-[4.4cqw]" />
        </span>
      ))}
    </div>
  );
}
