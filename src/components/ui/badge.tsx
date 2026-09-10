import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

type Tone = "green" | "amber" | "red" | "blue" | "gray" | "violet" | "gold";

const tones: Record<Tone, string> = {
  green: "bg-emerald-500/15 text-emerald-300 border border-emerald-500/20",
  amber: "bg-amber-500/15 text-amber-300 border border-amber-500/20",
  red: "bg-[#ff2a36]/15 text-[#ff5a63] border border-[#ff2a36]/25",
  blue: "bg-blue-500/15 text-blue-300 border border-blue-500/20",
  gray: "bg-zinc-500/15 text-zinc-300 border border-zinc-500/20",
  violet: "bg-violet-500/15 text-violet-300 border border-violet-500/20",
  gold: "bg-gold-soft text-[#ff6b72] border border-[#ff2a36]/25",
};

export function Badge({
  children,
  tone = "gray",
  className,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold",
        tones[tone],
        className
      )}
    >
      {children}
    </span>
  );
}
