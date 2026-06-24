import { motion } from "motion/react";
import { FEATURES } from "@/lib/site-data";
import { Reveal } from "@/components/Reveal";

export function WhyChoose() {
  return (
    <section className="section-y relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="script-accent text-3xl">Leading-edge</span>
          <h2 className="mt-1 text-3xl font-bold sm:text-5xl">Why Choose INFENSOL</h2>
          <p className="mt-4 text-foreground/70">
            KÖMMERLING profiles deliver the highest technical and physical performance values, with an
            extremely long service life and minimal maintenance.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <Reveal key={f.title} delay={(i % 4) * 0.08}>
              <motion.article
                whileHover={{ y: -8 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative h-full overflow-hidden rounded-2xl glass p-6"
              >
                <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-green/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-green/15 text-green transition-colors group-hover:bg-[var(--gradient-green)] group-hover:text-primary-foreground">
                  <f.icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">{f.description}</p>
              </motion.article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
