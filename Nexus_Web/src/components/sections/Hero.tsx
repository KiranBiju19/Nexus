import { motion, useScroll, useTransform } from "framer-motion"
import { Button } from "../ui/button"
import { ParticleBg } from "../ui/particle-bg"

export function Hero() {
  const { scrollY } = useScroll()
  const yParallax = useTransform(scrollY, [0, 1000], [0, 300])

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex items-center bg-[var(--obsidian)] overflow-hidden">
      
      {/* Particle Background */}
      <ParticleBg />

      {/* Radial Glow with Parallax */}
      <motion.div 
        className="absolute top-0 right-0 w-[800px] h-[800px] rounded-full pointer-events-none"
        style={{
          background: "radial-gradient(circle, rgba(232,184,109,0.07) 0%, rgba(82,201,160,0.04) 40%, rgba(12,24,32,0) 70%)",
          y: yParallax,
          x: "20%"
        }}
      />

      <div className="max-w-[1280px] w-full mx-auto px-5 md:px-7 lg:px-[60px] relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left Column */}
        <div className="lg:col-span-6 flex flex-col items-start fade-up">
          <span className="eyebrow text-[var(--leaf-signal)] mb-6">
            B2B Trade Network · 120+ Markets
          </span>
          <h1 className="font-display text-[clamp(52px,9vw,110px)] leading-[0.9] tracking-[0.03em] mb-6 text-white uppercase">
            Where Global <br />
            <span className="text-[var(--lotus-gold)]">Trade Closes.</span>
          </h1>
          <p className="text-white/45 font-body font-light text-lg md:text-xl max-w-[480px] mb-10 leading-relaxed">
            Connect with verified exporters, send RFQs, close deals in private rooms — LinkedIn for B2B trade.
          </p>
          
          <div className="flex flex-wrap items-center gap-4">
            <Button variant="default" size="lg">JOIN FREE</Button>
            <Button variant="tealOutline" size="lg">WATCH DEMO</Button>
          </div>
        </div>

        {/* Right Column (Live Feed Panel) */}
        <div className="lg:col-span-6 lg:col-start-8 fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="bg-[var(--obsidian-mid)]/80 backdrop-blur-md rounded-[10px] border border-white/5 overflow-hidden shadow-2xl">
            <div className="p-4 border-b border-white/5 bg-white/5">
              <span className="eyebrow text-[var(--lotus-gold)]/70">LIVE TRADE FEED</span>
            </div>
            <div className="p-2 flex flex-col gap-2">
              
              <div className="flex items-center justify-between p-3 rounded-[6px] hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[6px] bg-[var(--leaf-signal)]/10 border border-[var(--leaf-signal)]/20 flex items-center justify-center">
                    <span className="font-display text-xl text-[var(--leaf-signal)]">GH</span>
                  </div>
                  <div>
                    <h4 className="font-subheading text-white text-sm font-semibold">Ghana Cocoa</h4>
                    <p className="eyebrow text-white/40 mt-1">10,000 MT · PREMIUM</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[var(--lotus-gold)] text-sm">REQUEST</span>
                  <span className="text-[var(--leaf-signal)] opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0">→</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-[6px] hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[6px] bg-[var(--lotus-gold)]/10 border border-[var(--lotus-gold)]/20 flex items-center justify-center">
                    <span className="font-display text-xl text-[var(--lotus-gold)]">VN</span>
                  </div>
                  <div>
                    <h4 className="font-subheading text-white text-sm font-semibold">Vietnam Textiles</h4>
                    <p className="eyebrow text-white/40 mt-1">20 FCL · GRADE A</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[var(--lotus-gold)] text-sm">OFFER</span>
                  <span className="text-[var(--lotus-gold)] opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0">→</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-[6px] hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[6px] bg-[var(--leaf-signal)]/10 border border-[var(--leaf-signal)]/20 flex items-center justify-center">
                    <span className="font-display text-xl text-[var(--leaf-signal)]">IN</span>
                  </div>
                  <div>
                    <h4 className="font-subheading text-white text-sm font-semibold">India Cotton</h4>
                    <p className="eyebrow text-white/40 mt-1">5,000 MT · ORGANIC</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[var(--lotus-gold)] text-sm">REQUEST</span>
                  <span className="text-[var(--leaf-signal)] opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0">→</span>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 rounded-[6px] hover:bg-white/5 transition-colors group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-[6px] bg-[var(--pacific-teal)]/20 border border-[var(--pacific-teal)]/30 flex items-center justify-center">
                    <span className="font-display text-xl text-[var(--teal-bright)]">AE</span>
                  </div>
                  <div>
                    <h4 className="font-subheading text-white text-sm font-semibold">UAE Electronics</h4>
                    <p className="eyebrow text-white/40 mt-1">40 FCL · WHOLESALE</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="font-mono text-[var(--lotus-gold)] text-sm">OFFER</span>
                  <span className="text-[var(--teal-bright)] opacity-0 group-hover:opacity-100 transition-opacity translate-x-[-10px] group-hover:translate-x-0">→</span>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
