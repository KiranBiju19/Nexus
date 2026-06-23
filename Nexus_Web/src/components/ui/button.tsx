import * as React from "react"
import { cn } from "../../lib/utils"

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "tealOutline" | "ghost" | "vipGhost" | "muted" | "tealPrimary"
  size?: "default" | "sm" | "lg"
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    
    const baseStyles = "inline-flex items-center justify-center whitespace-nowrap rounded-[4px] font-subheading font-semibold transition-all duration-200 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50"
    
    const variants = {
      default: "bg-[var(--lotus-gold)] text-[#05080C] hover:brightness-110 hover:shadow-[0_0_15px_rgba(232,184,109,0.3)] hover:-translate-y-[1px]",
      tealPrimary: "bg-[var(--pacific-teal)] text-white hover:brightness-110 hover:shadow-[0_0_15px_rgba(33,92,107,0.3)] hover:-translate-y-[1px]",
      tealOutline: "border border-[var(--pacific-teal)] text-[var(--teal-bright)] hover:bg-[var(--pacific-teal)]/10 hover:-translate-y-[1px]",
      ghost: "hover:bg-white/5 text-white",
      vipGhost: "border border-[var(--lotus-gold)]/30 text-[var(--lotus-gold)] hover:bg-[var(--lotus-gold)]/10 hover:-translate-y-[1px]",
      muted: "bg-white/5 text-white/40 hover:bg-white/10 hover:text-white"
    }

    const sizes = {
      default: "h-10 px-4 py-2",
      sm: "h-8 px-3 text-xs",
      lg: "h-12 px-8 text-lg",
    }

    return (
      <button
        ref={ref}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      />
    )
  }
)
Button.displayName = "Button"

export { Button }
