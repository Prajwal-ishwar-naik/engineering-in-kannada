import { motion, useScroll, useSpring } from "framer-motion";

/** Continuous glowing cyan-to-violet scroll-progress bar fixed to the top of the viewport. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] bg-transparent" aria-hidden="true">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-[#00F0FF] via-[#38BDF8] to-[#7000FF] shadow-[0_0_12px_rgba(0,240,255,0.75)]"
        style={{ scaleX }}
      />
    </div>
  );
}
