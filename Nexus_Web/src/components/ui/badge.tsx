import * as React from "react"
import { cn } from "../../lib/utils"

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "esg" | "verified" | "category"
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  
  const variants = {
    default: "bg-white/5 text-white/70 border border-white/10",
    esg: "bg-[var(--leaf-dim)] text-[var(--leaf-signal)] border border-[var(--leaf-signal)]/30",
    verified: "bg-[var(--gold-dim)] text-[var(--lotus-gold)] border border-[var(--lotus-gold)]/30",
    category: "bg-[var(--pacific-teal)]/20 text-[var(--teal-bright)] border border-[var(--pacific-teal)]/35"
  }

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-[10px] font-mono font-medium uppercase tracking-wider transition-colors",
        variants[variant],
        className
      )}
      {...props}
    />
  )
}
