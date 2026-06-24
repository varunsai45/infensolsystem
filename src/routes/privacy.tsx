import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site-data";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — INFENSOL" },
      {
        name: "description",
        content:
          "Privacy Policy for INFENSOL — how we collect, use and protect the information you share through our contact forms, including your privacy rights.",
      },
      { property: "og:title", content: "Privacy Policy — INFENSOL" },
      {
        property: "og:description",
        content: "Learn how INFENSOL collects, uses and protects your enquiry information.",
      },
    ],
  }),
  component: Privacy,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="rounded-2xl glass p-7">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/70">{children}</div>
    </Reveal>
  );
}

function Privacy() {
  return (
    <section className="pt-36 pb-20">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="script-accent text-3xl">Legal</span>
          <h1 className="mt-1 text-4xl font-extrabold sm:text-6xl">Privacy Policy</h1>
          <p className="mt-4 text-lg text-foreground/75">
            Your privacy matters to {SITE.name}. This policy explains how we handle the information you share with
            us.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Last updated: January 2026</p>
        </Reveal>

        <div className="mt-12 grid gap-6">
          <Section title="1. Information We Collect">
            <p>
              When you submit an enquiry through our contact form, we collect the information you voluntarily provide,
              which may include:
            </p>
            <ul className="ml-1 space-y-1">
              <li>· Your name</li>
              <li>· Your phone number</li>
              <li>· Your email address</li>
              <li>· Your message or enquiry details</li>
            </ul>
            <p>We do not collect sensitive personal information through our website.</p>
          </Section>

          <Section title="2. How We Use Your Information">
            <p>The information you provide is used only to:</p>
            <ul className="ml-1 space-y-1">
              <li>· Respond to your enquiry and answer your questions</li>
              <li>· Provide product information, quotations and follow-up communication</li>
              <li>· Improve our services and customer experience</li>
            </ul>
            <p>We do not sell, rent or trade your personal information to third parties.</p>
          </Section>

          <Section title="3. Data Security">
            <p>
              We take reasonable technical and organisational measures to protect the information you share against
              unauthorised access, disclosure, alteration or destruction. While no method of transmission over the
              internet is completely secure, we are committed to safeguarding your data to the best of our ability.
            </p>
          </Section>

          <Section title="4. Your Privacy Rights">
            <p>You have the right to:</p>
            <ul className="ml-1 space-y-1">
              <li>· Request access to the personal information we hold about you</li>
              <li>· Request correction or deletion of your information</li>
              <li>· Withdraw consent for us to contact you</li>
            </ul>
            <p>To exercise any of these rights, please contact us using the details below.</p>
          </Section>

          <Section title="5. Contact for Privacy Enquiries">
            <p>
              If you have any questions or concerns about this Privacy Policy or how your information is handled, you
              can reach us at:
            </p>
            <ul className="ml-1 space-y-1">
              {SITE.phones.map((p) => (
                <li key={p}>
                  · Phone:{" "}
                  <a href={`tel:+91${p}`} className="text-green underline-offset-4 hover:underline">
                    +91 {p}
                  </a>
                </li>
              ))}
              <li>· {SITE.office.label}: {SITE.office.lines.join(" ")}</li>
            </ul>
            <p>
              You may also reach out through our{" "}
              <Link to="/contact" className="text-green underline-offset-4 hover:underline">
                contact page
              </Link>
              .
            </p>
          </Section>
        </div>
      </div>
    </section>
  );
}
