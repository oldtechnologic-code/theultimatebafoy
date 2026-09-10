import * as React from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "outline" | "ghost" | "gold" | "red" | "white";
type Size = "sm" | "md" | "lg";

const variants: Record<Variant, string> = {
  primary: "bg-gradient-navy text-white hover:opacity-95 shadow-lg shadow-black/40 border border-white/10",
  secondary: "bg-card text-foreground border border-border hover:bg-muted",
  outline: "border border-white/30 text-white hover:bg-white/10",
  ghost: "text-foreground hover:bg-muted",
  gold: "bg-gradient-red text-white hover:opacity-95 shadow-lg shadow-[#ff2a36]/30 glow-red",
  red: "bg-gradient-red text-white hover:opacity-95 shadow-lg shadow-[#ff2a36]/30 glow-red",
  white: "bg-white text-[#0a0a0d] hover:bg-gray-200 shadow-lg",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
}) {
  return (
    <button
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    />
  );
}
