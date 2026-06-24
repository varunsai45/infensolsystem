import { useRef } from "react";
import { Link } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import heroImg from "@/assets/hero-architecture.jpg";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  // Smooth parallax: background drifts & scales subtly as you scroll past the hero.
  const bgYRaw = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const bgScaleRaw = useTransform(scrollYProgress, [0, 1], [1.04, 1.16]);
  const bgY = useSpring(bgYRaw, { stiffness: 80, damping: 24 });
  const bgScale = useSpring(bgScaleRaw, { stiffness: 80, damping: 24 });
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const overlayOpacity = useTransform(scrollYProgress, [0, 1], [0.9, 0.45]);

  return (
    <section ref={sectionRef} className="relative flex min-h-screen items-center overflow-hidden">
      {/* full-bleed architectural background with parallax */}
      <motion.div className="absolute inset-0" style={{ y: bgY, scale: bgScale }}>
        <img
          src={heroImg}
          alt="Luxury modern villa at dusk with floor-to-ceiling INFENSOL aluminium windows and sliding glass doors"
          width={1920}
          height={1080}
          fetchPriority="high"
          className="h-full w-full object-cover [filter:saturate(1.1)_contrast(1.06)_brightness(1.02)]"
        />
      </motion.div>

      {/* cohesive lighting overlays — unify the product visualization with the scene */}
      <motion.div
        style={{ opacity: overlayOpacity }}
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background via-background/60 to-transparent"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/85 via-transparent to-background/25" />
      {/* premium green ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(80% 60% at 75% 40%, oklch(0.72 0.19 140 / 0.14), transparent 60%)",
        }}
      />

      {/* slow elegant glass reflection sweep across the whole hero */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 mix-blend-screen"
        style={{
          background:
            "linear-gradient(115deg, transparent 40%, rgba(255,255,255,0.10) 49%, rgba(255,255,255,0.02) 55%, transparent 64%)",
          backgroundSize: "260% 260%",
        }}
        animate={{ backgroundPositionX: ["-150%", "150%"] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", repeatDelay: 3 }}
      />

      {/* subtle grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.97 0 0) 1px, transparent 1px), linear-gradient(90deg, oklch(0.97 0 0) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <motion.div
        style={{ y: contentY }}
        className="relative mx-auto w-full max-w-7xl px-5 pt-28 pb-16 lg:px-8"
      >
        <div className="max-w-2xl">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-green"
          >
            KÖMMERLING · AluPure · PAN India
          </motion.span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] sm:text-6xl lg:text-7xl">
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="block"
            >
              German
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="block text-gradient-green"
            >
              Fenestration
            </motion.span>
            <motion.span
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.34 }}
              className="block"
            >
              <span className="script-accent text-5xl sm:text-7xl lg:text-8xl">systems</span>
            </motion.span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.46 }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/75"
          >
            Premium uPVC and Aluminium Doors &amp; Windows Solutions — engineered in the German tradition,
            crafted for Indian homes and architecture.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.58 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full bg-[var(--gradient-green)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-green transition-transform hover:scale-105"
            >
              <Phone className="h-4 w-4" />
              Contact Us
            </Link>
            <Link
              to="/contact"
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full border-2 border-green/70 bg-green/10 px-8 py-3.5 text-sm font-semibold text-green shadow-[0_0_28px_-6px_oklch(0.72_0.19_140/0.7)] backdrop-blur-sm transition-all duration-300 hover:border-green hover:bg-green hover:text-primary-foreground hover:shadow-[0_0_40px_-4px_oklch(0.72_0.19_140/0.9)] hover:scale-105"
            >
              {/* shine sweep on hover */}
              <span
                aria-hidden
                className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
              />
              <span className="relative">Get Quote</span>
              <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        <div className="flex h-9 w-5 items-start justify-center rounded-full border border-foreground/30 p-1">
          <div className="h-2 w-1 rounded-full bg-green" />
        </div>
      </motion.div>
    </section>
  );
}
