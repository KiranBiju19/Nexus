import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'
import { Button } from '../ui/button'
import { Badge } from '../ui/badge'
import { Card } from '../ui/card'

const listings = [
  {
    id: 1,
    country: 'GH',
    countryColor: 'from-[var(--leaf-signal)] to-[var(--forest)]',
    name: 'Raw Cocoa Beans',
    company: 'West Africa AgriCorp',
    origin: 'Kumasi, Ghana',
    volume: '10,000 MT',
    price: '$2,850 / MT',
    esg: true,
    verified: true,
  },
  {
    id: 2,
    country: 'VN',
    countryColor: 'from-[var(--lotus-gold)] to-[var(--obsidian)]',
    name: 'Premium Textiles',
    company: 'Mekong Weavers',
    origin: 'Ho Chi Minh, Vietnam',
    volume: '20 FCL',
    price: 'Index 142.5',
    esg: false,
    verified: true,
  },
  {
    id: 3,
    country: 'IN',
    countryColor: 'from-[var(--pacific-teal)] to-[var(--obsidian)]',
    name: 'Organic Cotton',
    company: 'Deccan Threads',
    origin: 'Gujarat, India',
    volume: '5,000 MT',
    price: '$85 / lb',
    esg: true,
    verified: false,
  },
  {
    id: 4,
    country: 'AE',
    countryColor: 'from-[var(--teal-bright)] to-[var(--obsidian)]',
    name: 'Consumer Electronics',
    company: 'Gulf Tech Wholesale',
    origin: 'Dubai, UAE',
    volume: '40 FCL',
    price: 'Custom Quote',
    esg: false,
    verified: true,
  }
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
}

export function Marketplace() {
  return (
    <section className="py-24 bg-[var(--obsidian)] relative z-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-7 lg:px-[60px]">
        
        {/* Header & Filter Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
          <div>
            <h2 className="font-display text-5xl text-white tracking-wide uppercase">Live Marketplace</h2>
            <p className="font-body text-white/50 mt-2">Connect directly with verified suppliers globally.</p>
          </div>

          <div className="flex items-center gap-2 bg-[var(--obsidian-mid)] p-1.5 rounded-full border border-white/5 overflow-x-auto max-w-full">
            <button className="px-4 py-1.5 rounded-full bg-[var(--lotus-gold)] text-[#05080C] text-sm font-medium whitespace-nowrap">All Assets</button>
            <button className="px-4 py-1.5 rounded-full text-white/60 hover:text-white transition-colors text-sm font-medium whitespace-nowrap">Agriculture</button>
            <button className="px-4 py-1.5 rounded-full text-white/60 hover:text-white transition-colors text-sm font-medium whitespace-nowrap">Metals</button>
            <button className="px-4 py-1.5 rounded-full text-white/60 hover:text-white transition-colors text-sm font-medium whitespace-nowrap">Energy</button>
          </div>
        </div>

        {/* Listings Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {listings.map(item => (
            <motion.div key={item.id} variants={itemVariants}>
              <Card className="bg-[rgba(18,33,48,0.7)] flex flex-col sm:flex-row gap-5 p-5 items-start sm:items-center w-full">
                
                {/* Country Icon */}
                <div className={`w-16 h-16 shrink-0 rounded-[6px] bg-gradient-to-br ${item.countryColor} flex items-center justify-center border border-white/10`}>
                  <span className="font-display text-3xl text-white">{item.country}</span>
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <h4 className="font-subheading font-bold text-white text-lg truncate">{item.name}</h4>
                    {item.esg && <Badge variant="esg">ESG CERTIFIED</Badge>}
                    {item.verified && <Badge variant="verified">VERIFIED</Badge>}
                  </div>
                  <p className="text-sm text-white/50 truncate">{item.company} · {item.origin}</p>
                </div>

                {/* Price & Actions */}
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between w-full sm:w-auto gap-4 sm:gap-2 mt-4 sm:mt-0 border-t border-white/5 sm:border-t-0 pt-4 sm:pt-0">
                  <div className="flex flex-col items-start sm:items-end">
                    <span className="font-mono text-[var(--lotus-gold)] font-medium">{item.price}</span>
                    <span className="eyebrow text-white/40 mt-1">VOL: {item.volume}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="tealOutline" size="sm">MESSAGE</Button>
                    <Button variant="default" size="sm">RFQ →</Button>
                  </div>
                </div>

              </Card>
            </motion.div>
          ))}
        </motion.div>

        <div className="mt-12 flex justify-center">
          <Button variant="ghost" className="text-white/60">VIEW ALL LISTINGS</Button>
        </div>
      </div>
    </section>
  )
}
