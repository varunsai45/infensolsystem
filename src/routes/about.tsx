import { createFileRoute } from "@tanstack/react-router";
import { motion } from "motion/react";
import { Target, Eye, Heart } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { TIMELINE, STATS, VALUES } from "@/lib/site-data";
import aboutImg from "@/assets/about-interior.jpg";
import upvcImg from "@/assets/upvc-window.jpg";
import aluImg from "@/assets/aluminium-system.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About INFENSOL — Energy-Efficient German Doors & Windows" },
      {
        name: "description",
        content:
          "INFENSOL — Innovative Fenestration Solutions, formed in Mysore in 2015. Our values, vision, KÖMMERLING heritage since 1897 and PAN India operations.",
      },
      { property: "og:title", content: "About INFENSOL" },
      { property: "og:description", content: "Our story, values, vision and the KÖMMERLING heritage since 1897." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <>
      {/* header */}
      <section className="relative overflow-hidden pt-36 pb-16">
        <div className="absolute inset-0">
          <img src={aboutImg} alt="" className="h-full w-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/90 to-background" />
        </div>
        <div className="relative mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal>
            <span className="script-accent text-3xl">Energy-Efficient</span>
            <h1 className="mt-1 text-4xl font-extrabold sm:text-6xl">Doors and Windows</h1>
            <p className="mt-4 max-w-2xl text-lg text-foreground/75">
              Located in Bangalore, distributing across PAN India — bringing German fenestration excellence
              to Indian homes and architecture.
            </p>
          </Reveal>
        </div>
      </section>

      {/* intro */}
      <section className="pb-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal>
            <h2 className="text-2xl font-bold sm:text-3xl">Company Introduction</h2>
            <p className="mt-5 leading-relaxed text-foreground/70">
              <span className="text-green">Infensol</span> — Innovative Fenestration Solutions was formed in
              Mysore in late 2015, after many years of watching the uPVC market in its infancy in India struggle
              to obtain acceptance despite international demand.
            </p>
            <p className="mt-4 leading-relaxed text-foreground/70">
              While the European and American markets for uPVC windows experienced exponential growth over the
              past three to four decades, India significantly lagged behind. With approximately 90% uPVC windows
              in Germany, 75% in Europe and 60% in North America, it comes as no surprise that India's market of
              less than 10% has recently undergone rapid and significant growth.
            </p>
            <p className="mt-6 text-sm font-semibold uppercase tracking-wider text-green">
              Santhosh MS
              <span className="block text-xs font-medium normal-case tracking-normal text-muted-foreground">
                Business Head, INFENSOL, Innovative Group
              </span>
            </p>
          </Reveal>
          <Reveal delay={0.1} className="grid grid-cols-2 gap-4">
            <img src={upvcImg} alt="uPVC window detail" loading="lazy" className="aspect-[3/4] w-full rounded-2xl object-cover shadow-elegant" />
            <img src={aluImg} alt="Aluminium system" loading="lazy" className="mt-8 aspect-[3/4] w-full rounded-2xl object-cover shadow-elegant" />
          </Reveal>
        </div>
      </section>

      {/* stats */}
      <section className="section-y">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 lg:grid-cols-4 lg:px-8">
          {STATS.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className="rounded-2xl glass p-6 text-center">
              <p className="text-gradient-green font-display text-4xl font-extrabold">
                <AnimatedCounter value={s.value} suffix={s.suffix} isYear={s.isYear} />
              </p>
              <p className="mt-2 text-sm text-foreground/65">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* timeline */}
      <section className="pb-8">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <span className="script-accent text-3xl">History</span>
            <h2 className="mt-1 text-3xl font-bold sm:text-5xl">Make the future</h2>
            <p className="mt-4 text-foreground/70">
              Founded by Karl Kömmerling in 1897, today a strong brand of the profine group, supplied in over
              60 countries worldwide.
            </p>
          </Reveal>
          <div className="relative mt-14">
            <div className="absolute left-0 top-6 hidden h-px w-full bg-border lg:block" />
            <div className="grid gap-8 lg:grid-cols-5">
              {TIMELINE.map((t, i) => (
                <Reveal key={t.year} delay={i * 0.08} className="relative">
                  <span className="grid h-12 w-12 place-items-center rounded-full bg-[var(--gradient-green)] font-display text-sm font-bold text-primary-foreground shadow-green">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-4 font-display text-2xl font-extrabold text-green">{t.year}</p>
                  <p className="mt-1 text-sm leading-relaxed text-foreground/65">{t.text}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* values / vision / objectives */}
      <section className="section-y">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            <ValueCard icon={Heart} title="Our Values" items={VALUES.map((v) => v.title)} />
            <Reveal delay={0.08}>
              <div className="h-full rounded-2xl glass p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-green/15 text-green">
                  <Eye className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">Our Vision</h3>
                <p className="mt-3 text-sm leading-relaxed text-foreground/65">
                  To become best fenestration solution provider of uPVC windows and system aluminum across India.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.16}>
              <div className="h-full rounded-2xl glass p-7">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-green/15 text-green">
                  <Target className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-xl font-semibold">Principal Objectives</h3>
                <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/65">
                  <li>· Produce exceptional quality uPVC windows and system aluminum for the Indian market.</li>
                  <li>· Grow the Indian uPVC market through energy-efficiency awareness.</li>
                  <li>· Grow the Infensol brand with unrivalled manufacturing expertise.</li>
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}

function ValueCard({
  icon: Icon,
  title,
  items,
}: {
  icon: typeof Heart;
  title: string;
  items: string[];
}) {
  return (
    <Reveal>
      <div className="h-full rounded-2xl glass p-7">
        <span className="grid h-12 w-12 place-items-center rounded-xl bg-green/15 text-green">
          <Icon className="h-6 w-6" />
        </span>
        <h3 className="mt-5 text-xl font-semibold">{title}</h3>
        <ul className="mt-3 space-y-2 text-sm leading-relaxed text-foreground/65">
          {items.map((it) => (
            <li key={it} className="flex items-start gap-2">
              <motion.span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-green" /> {it}
            </li>
          ))}
        </ul>
      </div>
    </Reveal>
  );
}
