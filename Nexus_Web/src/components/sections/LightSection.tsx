import { Button } from "../ui/button"

export function LightSection() {
  return (
    <section className="relative py-24 bg-[var(--washi-white)] text-[var(--obsidian)] overflow-hidden z-10" style={{ background: 'linear-gradient(135deg, #F4F1EC 60%, #EBE6DE 100%)' }}>
      <div className="max-w-[1280px] mx-auto px-5 md:px-7 lg:px-[60px] grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left Content */}
        <div className="fade-up">
          <span className="eyebrow text-[var(--pacific-teal)] mb-4 block">PROCUREMENT MANAGER VIEW</span>
          <h2 className="font-display text-6xl md:text-[80px] leading-[0.9] text-[var(--obsidian)] mb-6 uppercase tracking-wide">
            Source with <br />
            <span className="text-[var(--pacific-teal)]">Absolute Clarity.</span>
          </h2>
          <p className="font-body text-[var(--obsidian)]/60 text-lg mb-10 max-w-[480px]">
            Access deep commodity intelligence, verify supplier ESG credentials instantly, and streamline your entire procurement workflow in one unified dashboard.
          </p>
          
          <div className="flex gap-4">
            <Button variant="tealPrimary">START SOURCING</Button>
            <Button variant="ghost" className="text-[var(--pacific-teal)] hover:bg-[var(--pacific-teal)]/5">View Documentation</Button>
          </div>
        </div>

        {/* Right Content - Analytics/Live Feed Panel */}
        <div className="fade-up" style={{ animationDelay: '0.2s' }}>
          <div className="bg-white rounded-[12px] border border-black/5 shadow-[0_4px_24px_rgba(12,24,32,0.08)] p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-subheading font-bold text-lg text-[var(--obsidian)]">Procurement Analytics</h3>
              <select className="bg-[var(--washi-white)] border-none text-sm font-mono p-2 rounded outline-none cursor-pointer">
                <option>Q3 2026</option>
              </select>
            </div>
            
            <div className="space-y-4">
              <div className="p-4 rounded-[8px] bg-[#215C6B]/5 border border-[#215C6B]/10 flex justify-between items-center">
                <div>
                  <p className="eyebrow text-[var(--pacific-teal)]">ACTIVE RFQS</p>
                  <p className="font-display text-2xl mt-1">24</p>
                </div>
                <div className="h-10 w-[2px] bg-[#215C6B]/20" />
                <div>
                  <p className="eyebrow text-[var(--pacific-teal)]">PENDING APPROVAL</p>
                  <p className="font-display text-2xl mt-1">7</p>
                </div>
                <div className="h-10 w-[2px] bg-[#215C6B]/20" />
                <div>
                  <p className="eyebrow text-[var(--pacific-teal)]">SAVINGS YTD</p>
                  <p className="font-display text-2xl mt-1 text-[var(--leaf-signal)]">$1.2M</p>
                </div>
              </div>

              <div className="mt-6 border-t border-black/5 pt-4">
                <p className="eyebrow text-black/40 mb-4">RECENT ACTIVITY</p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-[var(--leaf-signal)]" />
                    <span className="font-medium">ESG Verification Approved</span>
                    <span className="text-black/40 ml-auto font-mono text-xs">2m ago</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="w-2 h-2 rounded-full bg-[var(--pacific-teal)]" />
                    <span className="font-medium">New Offer: Brazil Soybeans</span>
                    <span className="text-black/40 ml-auto font-mono text-xs">15m ago</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
