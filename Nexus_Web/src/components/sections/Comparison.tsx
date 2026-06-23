import { Check } from 'lucide-react'

const features = [
  { name: 'Verified Trade Profiles', std: true, vip: true },
  { name: 'Public Marketplace Access', std: true, vip: true },
  { name: 'Standard RFQ Threading', std: true, vip: true },
  { name: 'Basic Market Intelligence', std: true, vip: true },
  { name: 'Private Deal Rooms', std: false, vip: true },
  { name: 'End-to-End Encryption', std: false, vip: true },
  { name: 'Dedicated Trade Concierge', std: false, vip: true },
  { name: 'Custom Compliance & Logistics', std: false, vip: true },
  { name: 'Priority VIP Support', std: false, vip: true },
]

export function Comparison() {
  return (
    <section className="py-24 bg-[var(--obsidian)] relative z-10">
      <div className="max-w-[1000px] mx-auto px-5 md:px-7 lg:px-[60px]">
        
        <div className="text-center mb-16 fade-up">
          <h2 className="font-display text-5xl uppercase text-white tracking-wide">Choose Your <span className="text-[var(--lotus-gold)]">Tier</span></h2>
        </div>

        <div className="bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] rounded-[12px] overflow-hidden fade-up" style={{ animationDelay: '0.2s' }}>
          
          {/* Header */}
          <div className="grid grid-cols-2 relative">
            <div className="p-6 text-center bg-[rgba(255,255,255,0.02)]">
              <h3 className="font-subheading font-bold text-[rgba(244,241,236,0.5)] text-xl">Standard</h3>
            </div>
            
            <div className="p-6 text-center" style={{ background: 'rgba(232,184,109,0.08)' }}>
              <h3 className="font-vip text-[var(--lotus-gold)] text-2xl font-semibold italic">Platinum</h3>
            </div>
            
            {/* Vertical Divider */}
            <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-gradient-to-b from-[var(--lotus-gold)]/50 via-[var(--lotus-gold)]/20 to-transparent -translate-x-1/2" />
          </div>

          {/* Rows */}
          <div className="flex flex-col relative">
            {features.map((feat, idx) => (
              <div key={idx} className="grid grid-cols-2 relative border-t border-[rgba(255,255,255,0.06)]">
                
                {/* Standard Col */}
                <div className="p-4 flex items-center justify-center gap-3">
                  <span className="font-body text-sm text-[rgba(244,241,236,0.6)] text-right w-full sm:w-auto">{feat.name}</span>
                  {feat.std ? <Check className="w-4 h-4 text-white/30 shrink-0" /> : <div className="w-4 h-4 shrink-0" />}
                </div>

                {/* VIP Col */}
                <div className="p-4 flex items-center justify-center gap-3" style={{ borderBottom: idx !== features.length - 1 ? '1px solid rgba(232,184,109,0.06)' : 'none' }}>
                  {feat.vip ? <Check className="w-5 h-5 text-[var(--lotus-gold)] shrink-0" /> : <div className="w-5 h-5 shrink-0" />}
                  <span className="font-body text-sm text-[var(--lotus-gold)]/90 font-medium w-full sm:w-auto text-left hidden sm:block">{feat.name}</span>
                </div>
                
                {/* Vertical Divider */}
                <div className="absolute top-0 bottom-0 left-1/2 w-[1px] bg-[rgba(255,255,255,0.06)] -translate-x-1/2" />
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  )
}
