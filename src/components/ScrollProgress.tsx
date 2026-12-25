import { motion, useScroll, useSpring } from "framer-motion";

/** Thin animated scroll-progress indicator fixed to the top of lesson/article views. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-[55] h-[3px] bg-transparent" aria-hidden="true">
      <motion.div
        className="h-full origin-left bg-gradient-to-r from-primary via-primary to-highlight shadow-[0_0_10px_rgb(var(--color-primary)/0.55)]"
        style={{ scaleX }}
      />
    </div>
  );
}
