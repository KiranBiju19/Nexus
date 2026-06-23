import { motion } from 'framer-motion'

export function MarqueeTicker() {
  const items = [
    { label: "Ghana Cocoa", price: "$2,800/MT", trend: "+2.4%" },
    { label: "Vietnam Textiles", price: "Index 142.5", trend: "+0.8%" },
    { label: "India Cotton", price: "$85/lb", trend: "-1.2%" },
    { label: "UAE Electronics", price: "Vol: 42K", trend: "+5.1%" },
    { label: "Brazil Soybeans", price: "$420/MT", trend: "+0.4%" },
    { label: "Aus Iron Ore", price: "$110/MT", trend: "-2.1%" },
    { label: "US Wheat", price: "$215/MT", trend: "+1.1%" },
  ]

  // Duplicate for seamless loop
  const marqueeItems = [...items, ...items, ...items]

  return (
    <div className="w-full bg-[var(--obsidian-light)] border-b border-white/5 py-3 overflow-hidden flex relative z-10">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-33.333333%"] }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration: 20
        }}
      >
        {marqueeItems.map((item, idx) => (
          <div key={idx} className="flex items-center mx-6 gap-3">
            <span className="eyebrow text-white/70">{item.label}</span>
            <span className="font-mono text-sm text-[var(--lotus-gold)]">{item.price}</span>
            <span className={`font-mono text-xs ${item.trend.startsWith('+') ? 'text-[var(--leaf-signal)]' : 'text-red-400'}`}>
              {item.trend}
            </span>
            <span className="mx-6 text-white/20">·</span>
          </div>
        ))}
      </motion.div>
    </div>
  )
}
