import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export function MagneticCursor() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHoveringCTA, setIsHoveringCTA] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      // Find closest CTA button to potentially snap to (simplified magnetic effect)
      // Here we just track mouse position and hover state
      setMousePosition({ x: e.clientX, y: e.clientY });

      const target = e.target as HTMLElement;
      const isCTA = target.closest('button') || target.closest('a');
      setIsHoveringCTA(!!isCTA);
    };

    window.addEventListener("mousemove", updateMousePosition);
    return () => {
      window.removeEventListener("mousemove", updateMousePosition);
    };
  }, []);

  return (
    <motion.div
      className="fixed top-0 left-0 w-10 h-10 rounded-full pointer-events-none z-[9999] mix-blend-difference"
      animate={{
        x: mousePosition.x - 20,
        y: mousePosition.y - 20,
        scale: isHoveringCTA ? 5 : 3,
        backgroundColor: isHoveringCTA ? "var(--lotus-gold)" : "rgba(255, 255, 255, 1)",
      }}
      transition={{
        type: "spring",
        stiffness: 150,
        damping: 15,
        mass: 0.5,
      }}
    />
  );
}
