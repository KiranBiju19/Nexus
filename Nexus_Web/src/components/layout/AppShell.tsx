import { useEffect } from "react"
import type { ReactNode } from "react"
import Lenis from "lenis"
import { Navbar } from "./Navbar"
import { Footer } from "./Footer"
import { MagneticCursor } from "../ui/magnetic-cursor"

interface AppShellProps {
  children: ReactNode
  isVip?: boolean
}

export function AppShell({ children, isVip = false }: AppShellProps) {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    })

    function raf(time: number) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
    }
  }, [])

  return (
    <div className="relative min-h-screen selection:bg-[var(--lotus-gold)] selection:text-[#05080C]">
      <MagneticCursor />
      <Navbar isVip={isVip} />
      <main className="flex-1 w-full relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  )
}
