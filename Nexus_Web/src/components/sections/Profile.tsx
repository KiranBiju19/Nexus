import { Button } from "../ui/button"
import { Badge } from "../ui/badge"

export function Profile() {
  return (
    <section className="py-24 bg-[var(--obsidian)] relative z-10">
      <div className="max-w-[1000px] mx-auto px-5 md:px-7 lg:px-[60px]">
        
        <div className="rounded-[12px] overflow-hidden border border-white/10 bg-[var(--obsidian-mid)] fade-up">
          
          {/* Banner */}
          <div className="h-48 relative" style={{ background: 'linear-gradient(135deg, #122130 0%, #215C6B 60%, #1A3045 100%)' }}>
            <div className="absolute top-4 right-4 flex gap-2">
              <Badge variant="esg">✓ ESG CERTIFIED</Badge>
              <Badge variant="verified">✦ VERIFIED</Badge>
            </div>
          </div>

          <div className="px-8 pb-8 relative">
            
            {/* Avatar & Header Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end -mt-12 mb-6 gap-4">
              
              {/* Avatar */}
              <div className="w-24 h-24 rounded-[8px] bg-gradient-to-br from-[var(--lotus-gold)] to-[#C89A4E] border-[3px] border-[var(--obsidian-mid)] flex items-center justify-center shadow-lg">
                <span className="font-display text-4xl text-[#05080C]">WAA</span>
              </div>
              
              <div className="flex gap-3 w-full md:w-auto">
                <Button variant="tealOutline" className="flex-1 md:flex-none">MESSAGE</Button>
                <Button variant="default" className="flex-1 md:flex-none">SEND RFQ</Button>
              </div>
            </div>

            {/* Profile Info */}
            <div className="mb-8">
              <h2 className="font-subheading text-3xl font-bold text-white mb-2">West Africa AgriCorp</h2>
              <p className="font-body text-white/50">Kumasi, Ghana · Supplier of Raw Cocoa Beans & Cashews</p>
              
              <div className="flex gap-2 mt-4">
                <Badge variant="category">Agriculture</Badge>
                <Badge variant="category">Commodities</Badge>
                <Badge variant="category">Export</Badge>
              </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.04)] rounded-[8px]">
              
              <div className="flex flex-col">
                <span className="eyebrow text-white/40 mb-1">GMV (YTD)</span>
                <span className="font-mono text-xl text-[var(--lotus-gold)]">$42.5M</span>
              </div>
              
              <div className="flex flex-col">
                <span className="eyebrow text-white/40 mb-1">DEALS CLOSED</span>
                <span className="font-mono text-xl text-[var(--lotus-gold)]">148</span>
              </div>
              
              <div className="flex flex-col">
                <span className="eyebrow text-white/40 mb-1">TRUST SCORE</span>
                <span className="font-mono text-xl text-[var(--lotus-gold)]">99.4/100</span>
              </div>
              
              <div className="flex flex-col">
                <span className="eyebrow text-white/40 mb-1">YEARS ACTIVE</span>
                <span className="font-mono text-xl text-[var(--lotus-gold)]">12</span>
              </div>
              
            </div>

          </div>
        </div>

      </div>
    </section>
  )
}
