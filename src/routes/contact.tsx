import { createFileRoute } from "@tanstack/react-router";
import { Phone, MessageCircle, Factory, Building2 } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { QuoteForm } from "@/components/QuoteForm";
import { Logo } from "@/components/Logo";
import { SITE } from "@/lib/site-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact INFENSOL — Bangalore Office & Factory" },
      {
        name: "description",
        content:
          "Get in touch with INFENSOL. Call +91 9900716198 / +91 9632301790, WhatsApp us, or visit our Bangalore office and Bidadi factory.",
      },
      { property: "og:title", content: "Contact INFENSOL" },
      { property: "og:description", content: "Reach the INFENSOL team in Bangalore for premium uPVC & aluminium systems." },
    ],
  }),
  component: Contact,
});

function Contact() {
  return (
    <>
      <section className="pt-36 pb-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="max-w-2xl">
            <Logo className="h-8" />
            <span className="script-accent mt-6 block text-3xl">Let's talk</span>
            <h1 className="mt-1 text-4xl font-extrabold sm:text-6xl">Contact Us</h1>
            <p className="mt-4 text-lg text-foreground/75">
              Tell us about your project and our specialists will help you choose the right German
              fenestration system.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 lg:grid-cols-[1fr_1.1fr] lg:px-8">
          {/* info */}
          <Reveal className="space-y-5">
            <div className="rounded-2xl glass p-7">
              <h2 className="text-lg font-semibold">Phone</h2>
              <div className="mt-4 space-y-3">
                {SITE.phones.map((p) => (
                  <a key={p} href={`tel:+91${p}`} className="flex items-center gap-3 text-foreground/85 hover:text-green">
                    <span className="grid h-10 w-10 place-items-center rounded-full bg-green/15 text-green">
                      <Phone className="h-5 w-5" />
                    </span>
                    +91 {p}
                  </a>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-3">
                <a
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-green px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  <MessageCircle className="h-4 w-4" /> WhatsApp
                </a>
                <a
                  href={`tel:+91${SITE.phones[0]}`}
                  className="inline-flex items-center gap-2 rounded-full glass px-5 py-2.5 text-sm font-semibold text-foreground hover:text-green"
                >
                  <Phone className="h-4 w-4 text-green" /> Call
                </a>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl glass p-6">
                <Building2 className="h-6 w-6 text-green" />
                <h3 className="mt-3 font-semibold">{SITE.office.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">{SITE.office.lines.join(" ")}</p>
              </div>
              <div className="rounded-2xl glass p-6">
                <Factory className="h-6 w-6 text-green" />
                <h3 className="mt-3 font-semibold">{SITE.factory.label}</h3>
                <p className="mt-2 text-sm leading-relaxed text-foreground/65">{SITE.factory.lines.join(" ")}</p>
              </div>
            </div>

            <div className="overflow-hidden rounded-2xl glass">
              <iframe
                title="INFENSOL Bangalore office map"
                src="https://www.google.com/maps?q=Primrose+Road+Ashok+Nagar+MG+Road+Bangalore+560025&output=embed"
                className="h-72 w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* form */}
          <Reveal delay={0.1}>
            <QuoteForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}

