import { motion } from 'framer-motion'
import type { Variants } from 'framer-motion'

const features = [
  {
    title: "Trade Profiles",
    desc: "LinkedIn-style profiles displaying <strong class='text-[rgba(244,241,236,0.8)] font-medium'>GMV, deal count, and trust scores</strong> to establish instant credibility."
  },
  {
    title: "RFQ Threading",
    desc: "Seamlessly anchor requests to specific <strong class='text-[rgba(244,241,236,0.8)] font-medium'>commodity listings</strong>, keeping all negotiations contextual and organized."
  },
  {
    title: "ESG Certification signals",
    desc: "Instantly identify sustainable partners via verified <strong class='text-[rgba(244,241,236,0.8)] font-medium text-[var(--leaf-signal)]'>Leaf Signal</strong> badges tied to global compliance registries."
  },
  {
    title: "Institutional Authority",
    desc: "A strictly moderated network ensuring <strong class='text-[rgba(244,241,236,0.8)] font-medium text-[var(--pacific-teal)]'>Pacific Teal</strong> standard compliance for every transaction."
  },
  {
    title: "Private Deal Rooms",
    desc: "Exclusive VIP spaces for executing high-volume contracts with <strong class='text-[rgba(244,241,236,0.8)] font-medium'>end-to-end encryption</strong>."
  },
  {
    title: "Trade Concierge",
    desc: "On-demand expert assistance for <strong class='text-[rgba(244,241,236,0.8)] font-medium'>custom logistics</strong>, financing, and cross-border regulatory compliance."
  }
]

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
}

export function Features() {
  return (
    <section className="py-24 bg-[var(--obsidian-mid)] border-t border-white/5 relative z-10">
      <div className="max-w-[1280px] mx-auto px-5 md:px-7 lg:px-[60px]">
        
        <div className="mb-16 fade-up">
          <span className="eyebrow text-white/40 mb-4 block">THE ARCHITECTURE</span>
          <h2 className="font-vip italic text-3xl md:text-4xl text-white max-w-2xl">
            Why every decision <br />
            <span className="font-display not-italic text-5xl md:text-[80px] uppercase text-[var(--lotus-gold)] tracking-wide mt-2 block">Works.</span>
          </h2>
        </div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {features.map((feat, idx) => (
            <motion.div 
              key={idx} 
              variants={itemVariants}
              className="bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-[10px] p-6 hover:bg-[rgba(255,255,255,0.05)] hover:border-[rgba(255,255,255,0.12)] transition-all duration-300 group hover:-translate-y-1"
            >
              <h3 className="font-vip text-[17px] text-white mb-3 group-hover:text-[var(--lotus-gold)] transition-colors">{feat.title}</h3>
              <p 
                className="font-body text-[11px] text-[rgba(244,241,236,0.5)] leading-[1.9]"
                dangerouslySetInnerHTML={{ __html: feat.desc }}
              />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  )
}
