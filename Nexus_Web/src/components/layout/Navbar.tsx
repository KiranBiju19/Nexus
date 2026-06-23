import { useState } from "react"
import { motion, useScroll, useMotionValueEvent } from "framer-motion"
import { Button } from "../ui/button"

export function Navbar({ isVip = false }: { isVip?: boolean }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50)
  })

  const navBg = isScrolled ? "bg-[var(--obsidian)]/90 backdrop-blur-md border-b border-white/5" : "bg-transparent border-b border-transparent"
  const logoColors = isVip ? "from-[var(--lotus-gold)] to-[#C89A4E]" : "from-[var(--pacific-teal)] to-[var(--lotus-gold)]"

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${navBg}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-7 lg:px-[60px] h-20 flex items-center justify-between">
        
        {/* Logo */}
        <div className="flex items-center gap-3">
          <div className={`w-6 h-6 rounded-[4px] bg-gradient-to-br ${logoColors}`} />
          <span className="font-display text-2xl tracking-[0.18em] mt-1 text-white">NEXUS</span>
        </div>

        {/* Links */}
        <nav className="hidden md:flex items-center gap-8">
          {isVip ? (
            <>
              <a href="#" className="eyebrow text-[var(--lotus-gold)]">Members Lounge</a>
              <a href="#" className="eyebrow text-white/60 hover:text-white transition-colors">Private Deal Rooms</a>
              <a href="#" className="eyebrow text-white/60 hover:text-white transition-colors">Encrypted Channels</a>
              <a href="#" className="eyebrow text-white/60 hover:text-white transition-colors">Trade Concierge</a>
            </>
          ) : (
            <>
              <a href="#" className="eyebrow text-[var(--lotus-gold)]">Trade</a>
              <a href="#" className="eyebrow text-white/60 hover:text-white transition-colors">Intelligence</a>
              <a href="#" className="eyebrow text-white/60 hover:text-white transition-colors">ESG</a>
              <a href="#" className="eyebrow text-white/60 hover:text-white transition-colors">Members</a>
            </>
          )}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={() => document.documentElement.classList.toggle('light')}
            className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors"
            title="Toggle Theme"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>
          </button>
          
          <Button variant={isVip ? "vipGhost" : "tealOutline"} className="hidden md:inline-flex">
            {isVip ? "CONCIERGE" : "REQUEST ACCESS"}
          </Button>
          <Button variant="default">SIGN IN</Button>
        </div>
      </div>
    </motion.header>
  )
}
