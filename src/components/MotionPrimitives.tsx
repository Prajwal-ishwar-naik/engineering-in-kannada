import { useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useMotionTemplate, useMotionValue, useSpring, type HTMLMotionProps } from "framer-motion";
import { cn } from "../lib/cn";

interface SparkBurst {
  id: number;
  x: number;
  y: number;
}

const SPARK_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315];

/**
 * Global click-spark overlay: spawns a crisp 8-particle cyan/violet burst
 * from every click point anywhere on the page.
 */
export function ClickSpark() {
  const [bursts, setBursts] = useState<SparkBurst[]>([]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      const id = Date.now() + Math.random();
      setBursts((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
    };

    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    return () => window.removeEventListener("pointerdown", onPointerDown);
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] overflow-hidden" aria-hidden="true">
      <AnimatePresence>
        {bursts.map((burst) => (
          <div key={burst.id} style={{ left: burst.x, top: burst.y }} className="absolute">
            <motion.span
              initial={{ scale: 0.2, opacity: 0.7 }}
              animate={{ scale: 2.2, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              onAnimationComplete={() => setBursts((prev) => prev.filter((b) => b.id !== burst.id))}
              className="absolute -ml-4 -mt-4 h-8 w-8 rounded-full border border-primary/70"
            />
            {SPARK_ANGLES.map((deg, idx) => {
              const rad = (deg * Math.PI) / 180;
              const tx = Math.cos(rad) * 26;
              const ty = Math.sin(rad) * 26;
              return (
                <motion.span
                  key={deg}
                  initial={{ x: 0, y: 0, scale: 1, opacity: 1 }}
                  animate={{ x: tx, y: ty, scale: 0, opacity: 0 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "absolute -ml-0.5 -mt-0.5 h-1.5 w-1.5 rounded-full",
                    idx % 2 === 0 ? "bg-primary shadow-[0_0_8px_#00F0FF]" : "bg-secondary shadow-[0_0_8px_#7000FF]"
                  )}
                />
              );
            })}
          </div>
        ))}
      </AnimatePresence>
    </div>
  );
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

interface TactileButtonProps extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
}

/**
 * Tactile spring button with hover lift (1.04), press compression (0.92),
 * and a radiating click ripple burst.
 */
export function TactileButton({
  children,
  className,
  variant = "primary",
  onClick,
  ...props
}: TactileButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX ? e.clientX - rect.left : rect.width / 2;
    const y = e.clientY ? e.clientY - rect.top : rect.height / 2;
    const id = Date.now() + Math.random();
    setRipples((prev) => [...prev.slice(-3), { id, x, y }]);
    onClick?.(e);
  };

  const baseVariant =
    variant === "primary"
      ? "btn-primary"
      : variant === "secondary"
        ? "btn-secondary"
        : "btn-ghost";

  return (
    <motion.button
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.92 }}
      transition={{ type: "spring", stiffness: 420, damping: 24 }}
      onClick={handleClick}
      className={cn(baseVariant, "relative overflow-hidden", className)}
      {...props}
    >
      {ripples.map((r) => (
        <motion.span
          key={r.id}
          aria-hidden="true"
          initial={{ scale: 0, opacity: 0.55 }}
          animate={{ scale: 4.2, opacity: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          onAnimationComplete={() => setRipples((prev) => prev.filter((item) => item.id !== r.id))}
          style={{ left: r.x, top: r.y }}
          className="pointer-events-none absolute -ml-6 -mt-6 h-12 w-12 rounded-full bg-white/40"
        />
      ))}
      <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  tilt?: boolean;
}

/**
 * Glassmorphic card with cursor-tracking cyan/violet spotlight, subtle 3D tilt,
 * and staggered scroll-reveal entrance.
 */
export function SpotlightCard({ children, className, delay = 0, tilt = true }: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(-300);
  const mouseY = useMotionValue(-300);

  const rotateX = useSpring(0, { stiffness: 260, damping: 24 });
  const rotateY = useSpring(0, { stiffness: 260, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(0, 240, 255, 0.16), rgba(112, 0, 255, 0.08) 45%, transparent 75%)`;

  const onMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    mouseX.set(x);
    mouseY.set(y);

    if (tilt) {
      const px = (x / rect.width - 0.5) * 2;
      const py = (y / rect.height - 0.5) * 2;
      rotateX.set(-py * 3.5);
      rotateY.set(px * 3.5);
    }
  };

  const onMouseLeave = () => {
    mouseX.set(-300);
    mouseY.set(-300);
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={tilt ? { rotateX, rotateY, transformPerspective: 1000 } : undefined}
      className={cn(
        "card group relative overflow-hidden transition-[border-color,box-shadow] duration-300 hover:border-primary/45 hover:shadow-card-hover",
        className
      )}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />
      {children}
    </motion.div>
  );
}
