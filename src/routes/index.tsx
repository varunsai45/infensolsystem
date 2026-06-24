import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "motion/react";
import { ArrowUpRight, ArrowRight, CheckCircle2 } from "lucide-react";
import { Hero } from "@/components/home/Hero";
import { WhyChoose } from "@/components/home/WhyChoose";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { STATS, SITE } from "@/lib/site-data";
import upvcImg from "@/assets/upvc-window.jpg";
import aluImg from "@/assets/aluminium-system.jpg";
import aboutImg from "@/assets/about-interior.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "INFENSOL — German Fenestration Systems | Premium uPVC & Aluminium" },
      {
        name: "description",
        content:
          "Premium German uPVC and Aluminium doors & windows. KÖMMERLING & AluPure systems — energy efficient, secure and built for India.",
      },
      { property: "og:title", content: "INFENSOL — German Fenestration Systems" },
      {
        property: "og:description",
        content: "Premium German uPVC and Aluminium doors & windows solutions, distributing across PAN India.",
      },
    ],
  }),
  component: Index,
});

const SYSTEMS = [
  {
    name: "Koemmerling uPVC",
    img: upvcImg,
    href: SITE.upvcUrl,
    desc: "Energy-efficient multi-chamber uPVC windows and doors with intelligent locking, lead-free profiles and the Komalit-Z compound made for tropical climates.",
    points: ["Casement & sliding systems", "Superior thermal & sound insulation", "Lead-free, low maintenance"],
  },
  {
    name: "Koemmerling Aluminium Systems",
    img: aluImg,
    href: SITE.aluminiumUrl,
    desc: "AluPure aluminium windows, doors and sliding systems offering the highest level of quality and security — classic lines for modern architecture.",
    points: ["APC / APSL system range", "Powder & anodic finishing", "Slim sightlines, lasting value"],
  },
];

function Index() {
  return (
    <>
      <Hero />

      {/* Systems */}
      <section className="section-y">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="script-accent text-3xl">Cutting-edge</span>
            <h2 className="mt-1 text-3xl font-bold sm:text-5xl">Systems considered the best the world over</h2>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            {SYSTEMS.map((s, i) => (
              <Reveal key={s.name} delay={i * 0.1}>
                <motion.a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -6 }}
                  className="group block h-full overflow-hidden rounded-3xl glass"
                >
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={s.img}
                      alt={s.name}
                      loading="lazy"
                      width={1280}
                      height={1024}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-card via-card/40 to-transparent" />
                    <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-[var(--gradient-green)] text-primary-foreground shadow-green">
                      <ArrowUpRight className="h-5 w-5" />
                    </span>
                  </div>
                  <div className="p-7">
                    <h3 className="text-2xl font-bold group-hover:text-green">{s.name}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-foreground/65">{s.desc}</p>
                    <ul className="mt-5 space-y-2">
                      {s.points.map((p) => (
                        <li key={p} className="flex items-center gap-2 text-sm text-foreground/80">
                          <CheckCircle2 className="h-4 w-4 text-green" /> {p}
                        </li>
                      ))}
                    </ul>
                    <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-green">
                      Visit website <ArrowUpRight className="h-4 w-4" />
                    </span>
                  </div>
                </motion.a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative overflow-hidden border-y border-border bg-[var(--gradient-ink)] py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 lg:grid-cols-4 lg:px-8">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="text-center">
              <p className="text-gradient-green font-display text-4xl font-extrabold sm:text-5xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} isYear={s.isYear} />
              </p>
              <p className="mt-2 text-sm text-foreground/65">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <WhyChoose />

      {/* About preview */}
      <section className="section-y">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl shadow-elegant">
              <img
                src={aboutImg}
                alt="Modern interior with floor-to-ceiling windows"
                loading="lazy"
                width={1080}
                height={1350}
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <span className="script-accent text-3xl">Energy-efficient</span>
            <h2 className="mt-1 text-3xl font-bold sm:text-5xl">Doors & Windows for a modern living</h2>
            <p className="mt-5 leading-relaxed text-foreground/70">
              INFENSOL — Innovative Fenestration Solutions was formed in Mysore in late 2015, manufacturing
              KÖMMERLING uPVC windows and distributing across PAN India. With ~90% uPVC penetration in Germany
              and under 10% in India, we are bringing world-class German fenestration to a rapidly growing market.
            </p>
            <Link
              to="/about"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[var(--gradient-green)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-green transition-transform hover:scale-105"
            >
              Discover our story <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 pb-24 lg:px-8">
        <Reveal className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[2rem] border border-green/30 bg-[var(--gradient-ink)] p-10 text-center sm:p-16">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-green/20 blur-3xl" />
            <h2 className="relative text-3xl font-bold sm:text-4xl">Ready to transform your spaces?</h2>
            <p className="relative mx-auto mt-4 max-w-xl text-foreground/70">
              Talk to our specialists for a tailored quote on KÖMMERLING uPVC and AluPure aluminium systems.
            </p>
            <div className="relative mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/contact"
                className="rounded-full bg-[var(--gradient-green)] px-7 py-3.5 text-sm font-semibold text-primary-foreground shadow-green transition-transform hover:scale-105"
              >
                Get a Quote
              </Link>
              <a
                href={`tel:+91${SITE.phones[0]}`}
                className="rounded-full glass px-7 py-3.5 text-sm font-semibold text-foreground transition-colors hover:text-green"
              >
                Call +91 {SITE.phones[0]}
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
