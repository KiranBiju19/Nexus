import { AppShell } from "./components/layout/AppShell"
import { Hero } from "./components/sections/Hero"
import { StatsBand } from "./components/sections/StatsBand"
import { MarqueeTicker } from "./components/sections/MarqueeTicker"
import { LightSection } from "./components/sections/LightSection"
import { Marketplace } from "./components/sections/Marketplace"
import { Features } from "./components/sections/Features"
import { Comparison } from "./components/sections/Comparison"
import { Profile } from "./components/sections/Profile"
import { VipSection } from "./components/sections/VipSection"

function App() {
  return (
    <AppShell>
      <Hero />
      <StatsBand />
      <MarqueeTicker />
      <LightSection />
      
      {/* 60/40 Hybrid Background Effect for Marketplace & Features */}
      <div className="bg-[var(--hybrid-bg)]">
        <Marketplace />
        <Features />
      </div>

      <Comparison />
      <Profile />
      <VipSection />
    </AppShell>
  )
}

export default App
