import { useRef } from 'react'
import { useInView } from 'framer-motion'
import NumberFlow from '@number-flow/react'

export function StatsBand() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section ref={ref} className="w-full bg-[var(--obsidian-mid)] border-y border-white/5 py-12 relative z-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-7 lg:px-[60px] flex flex-wrap justify-between items-center gap-8 md:gap-4">
        
        <div className="flex flex-col items-center flex-1 min-w-[150px]">
          <div className="font-display text-[48px] text-[var(--lotus-gold)] tracking-wide flex items-center">
            <NumberFlow value={isInView ? 14000 : 0} format={{ notation: 'compact' }} />
            <span>+</span>
          </div>
          <span className="eyebrow text-white/40 mt-1">Companies</span>
        </div>

        <div className="hidden md:block w-[1px] h-12 bg-white/5" />

        <div className="flex flex-col items-center flex-1 min-w-[150px]">
          <div className="font-display text-[48px] text-[var(--lotus-gold)] tracking-wide flex items-center">
            <span>$</span>
            <NumberFlow value={isInView ? 2.8 : 0} format={{ minimumFractionDigits: 1 }} />
            <span>B</span>
          </div>
          <span className="eyebrow text-white/40 mt-1">Trade Volume</span>
        </div>

        <div className="hidden md:block w-[1px] h-12 bg-white/5" />

        <div className="flex flex-col items-center flex-1 min-w-[150px]">
          <div className="font-display text-[48px] text-[var(--lotus-gold)] tracking-wide flex items-center">
            <NumberFlow value={isInView ? 98 : 0} />
          </div>
          <span className="eyebrow text-white/40 mt-1">Countries</span>
        </div>

        <div className="hidden lg:block w-[1px] h-12 bg-white/5" />

        <div className="flex flex-col items-center flex-1 min-w-[150px]">
          <div className="font-display text-[48px] text-[var(--lotus-gold)] tracking-wide flex items-center">
            <NumberFlow value={isInView ? 47 : 0} />
            <span>K</span>
          </div>
          <span className="eyebrow text-white/40 mt-1">RFQs Sent</span>
        </div>

      </div>
    </section>
  )
}
