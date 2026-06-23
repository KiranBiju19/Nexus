export function Footer() {
  return (
    <footer className="bg-[#05080C] pt-20 relative overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-7 lg:px-[60px]">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Column */}
          <div className="col-span-1 md:col-span-1 flex flex-col items-start">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-6 h-6 rounded-[4px] bg-gradient-to-br from-[var(--pacific-teal)] to-[var(--lotus-gold)]" />
              <span className="font-display text-2xl tracking-[0.18em] mt-1 text-white">NEXUS</span>
            </div>
            <p className="text-white/40 font-body text-sm italic">"Where global trade closes."</p>
          </div>

          {/* Links Columns */}
          <div className="flex flex-col gap-4">
            <h4 className="eyebrow text-white/60 mb-2">Platform</h4>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Marketplace</a>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Private Deal Rooms</a>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">ESG Certification</a>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Pricing</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="eyebrow text-white/60 mb-2">Company</h4>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">About Us</a>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Careers</a>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Press</a>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Contact</a>
          </div>

          <div className="flex flex-col gap-4">
            <h4 className="eyebrow text-white/60 mb-2">Legal</h4>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Compliance</a>
            <a href="#" className="text-white/40 hover:text-[#F4F1EC] text-sm transition-colors">Trust Center</a>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 relative">
          <p className="eyebrow text-white/30">© 2026 NEXUS PLATFORM. ALL RIGHTS RESERVED.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="text-white/30 hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="text-white/30 hover:text-white transition-colors">Twitter</a>
          </div>
        </div>
      </div>
      
      {/* Gradient Separator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-[var(--lotus-gold)] via-[var(--leaf-signal)] to-transparent opacity-25" />
    </footer>
  )
}
