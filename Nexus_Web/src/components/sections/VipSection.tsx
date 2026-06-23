import { Button } from "../ui/button"

export function VipSection() {
  return (
    <section className="py-32 relative z-10 overflow-hidden" style={{ background: 'linear-gradient(135deg, #120900 35%, #1E0F04 65%, #280F03)' }}>
      
      {/* Decorative Gold Elements */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[var(--lotus-gold)] opacity-[0.03] blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#C89A4E] opacity-[0.02] blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 md:px-7 lg:px-[60px] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <div className="fade-up relative z-10">
          <div className="flex items-center gap-3 mb-6">
            <span className="eyebrow text-[var(--lotus-gold)]/70">PLATINUM EXPERIENCE</span>
            <div className="h-[1px] w-12 bg-[var(--lotus-gold)]/30" />
            <span className="font-mono text-[var(--lotus-gold)] text-xs tracking-wider animate-pulse">✦ 847 VERIFIED MEMBERS</span>
          </div>
          
          <h2 className="font-vip text-5xl md:text-6xl text-gradient-vip mb-6 leading-[1.1]">
            Private Deal Rooms for <br/> Elite Commodities.
          </h2>
          
          <p className="font-vip text-[var(--lotus-gold)]/60 text-xl md:text-2xl mb-10 max-w-[500px] leading-relaxed">
            Execute high-volume contracts with end-to-end encryption. Backed by our dedicated Trade Concierge for custom logistics and compliance.
          </p>
          
          <div className="flex gap-4">
            <Button variant="default" size="lg" className="px-8 bg-gradient-to-r from-[var(--lotus-gold)] to-[#C89A4E] text-[#120900]">APPLY FOR PLATINUM</Button>
          </div>
        </div>

        {/* Right Content - Deal Room UI */}
        <div className="fade-up relative z-10" style={{ animationDelay: '0.2s' }}>
          
          <div 
            className="rounded-[12px] p-6 shadow-2xl relative"
            style={{ 
              background: 'rgba(20,11,4,0.95)', 
              border: '1px solid rgba(200,154,78,0.12)', 
              borderLeft: '2px solid #C89A4E' 
            }}
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-8 border-b border-[var(--lotus-gold)]/10 pb-4">
              <div>
                <h3 className="font-vip text-2xl text-[var(--lotus-gold)]">Contract #NX-8924</h3>
                <p className="eyebrow text-[var(--lotus-gold)]/50 mt-1">RAW COCOA BEANS · 10,000 MT</p>
              </div>
              <div className="w-10 h-10 rounded-full border border-[var(--lotus-gold)]/30 flex items-center justify-center bg-[var(--lotus-gold)]/5">
                <span className="font-display text-[var(--lotus-gold)] text-xl">GH</span>
              </div>
            </div>

            {/* Messages */}
            <div className="space-y-6 mb-8">
              
              {/* Concierge Bubble */}
              <div className="bg-[#1A0D05] border border-[var(--lotus-gold)]/10 border-l-[2px] border-l-[var(--lotus-gold)] p-4 rounded-r-[8px]">
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[var(--lotus-gold)] animate-pulse" />
                  <span className="eyebrow text-[var(--lotus-gold)]">TRADE CONCIERGE</span>
                </div>
                <p className="font-body text-white/70 text-sm">
                  The counterparty has requested a slight adjustment to the delivery schedule. They are offering a <strong className="text-[var(--lotus-gold)] font-medium">2% discount</strong> for a 14-day extension.
                </p>
              </div>

              {/* Counter-offer Card */}
              <div className="bg-[#120900] border border-[var(--lotus-gold)]/20 p-5 rounded-[8px]">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="eyebrow text-[var(--lotus-gold)]/60">REVISED OFFER</span>
                    <p className="font-mono text-[var(--lotus-gold)] text-lg mt-1">$2,793 / MT</p>
                  </div>
                  <div className="text-right">
                    <span className="eyebrow text-[var(--lotus-gold)]/60">DELIVERY</span>
                    <p className="font-mono text-white/80 text-sm mt-1">OCT 14 - 28</p>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 pt-4 border-t border-[var(--lotus-gold)]/10">
                  <Button variant="default" size="sm" className="flex-1 min-w-[80px]">ACCEPT</Button>
                  <Button variant="vipGhost" size="sm" className="flex-1 min-w-[80px]">COUNTER</Button>
                  <Button variant="muted" size="sm" className="flex-1 min-w-[80px]">DECLINE</Button>
                </div>
              </div>

            </div>

            {/* Input Placeholder */}
            <div className="relative">
              <input 
                type="text" 
                placeholder="Reply in private deal room..." 
                className="w-full bg-[#120900] border border-[var(--lotus-gold)]/15 rounded-[6px] py-3 px-4 font-mono italic text-sm text-[var(--lotus-gold)] placeholder:text-[var(--lotus-gold)]/30 focus:outline-none focus:border-[var(--lotus-gold)]/40 transition-colors"
                disabled
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  )
}
