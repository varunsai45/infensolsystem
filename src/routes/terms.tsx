import { createFileRoute } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { Reveal } from "@/components/Reveal";
import { SITE } from "@/lib/site-data";

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms & Conditions — INFENSOL" },
      {
        name: "description",
        content:
          "Terms & Conditions for using the INFENSOL website, including website usage, service disclaimers, contact form usage, intellectual property and limitation of liability.",
      },
      { property: "og:title", content: "Terms & Conditions — INFENSOL" },
      {
        property: "og:description",
        content: "Read the terms governing your use of the INFENSOL website and services.",
      },
    ],
  }),
  component: Terms,
});

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <Reveal className="rounded-2xl glass p-7">
      <h2 className="text-xl font-semibold text-foreground">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed text-foreground/70">{children}</div>
    </Reveal>
  );
}

function Terms() {
  return (
    <section className="pt-36 pb-20">
      <div className="mx-auto max-w-4xl px-5 lg:px-8">
        <Reveal className="max-w-2xl">
          <span className="script-accent text-3xl">Legal</span>
          <h1 className="mt-1 text-4xl font-extrabold sm:text-6xl">Terms &amp; Conditions</h1>
          <p className="mt-4 text-lg text-foreground/75">
            Please read these terms carefully before using the {SITE.name} website and services.
          </p>
          <p className="mt-2 text-sm text-muted-foreground">Last updated: January 2026</p>
        </Reveal>

        <div className="mt-12 grid gap-6">
          <Section title="1. Website Usage Terms">
            <p>
              By accessing or using the {SITE.name} ({SITE.fullName}) website, you agree to be bound by these Terms
              &amp; Conditions and all applicable laws. If you do not agree with any part of these terms, please
              discontinue use of the website.
            </p>
            <p>
              You agree to use this website only for lawful purposes and in a manner that does not infringe the
              rights of, or restrict or inhibit the use and enjoyment of, this website by any third party.
            </p>
          </Section>

          <Section title="2. Service Information Disclaimer">
            <p>
              All product specifications, descriptions, images and service information presented on this website are
              provided for general informational purposes only. While we make every effort to keep this information
              accurate and up to date, {SITE.name} does not warrant that the content is complete, current or
              error-free.
            </p>
            <p>
              Product availability, specifications and pricing are subject to change without notice. Final details
              will be confirmed directly with our team during the enquiry and quotation process.
            </p>
          </Section>

          <Section title="3. Contact Form Usage Terms">
            <p>
              When you submit an enquiry through our contact form, you agree to provide accurate and truthful
              information. The details you share (such as your name, phone number, email address and message) are
              used solely to respond to your enquiry and provide relevant product or service information.
            </p>
            <p>
              You must not use the contact form to transmit unlawful, abusive, misleading or unsolicited
              promotional content.
            </p>
          </Section>

          <Section title="4. Intellectual Property Notice">
            <p>
              All content on this website — including text, graphics, logos, brand names, images and design — is the
              property of {SITE.name} or its respective licensors and is protected by applicable intellectual
              property laws.
            </p>
            <p>
              You may not reproduce, distribute, modify or republish any material from this website without prior
              written permission.
            </p>
          </Section>

          <Section title="5. Limitation of Liability">
            <p>
              To the fullest extent permitted by law, {SITE.name} shall not be liable for any direct, indirect,
              incidental or consequential damages arising from the use of, or inability to use, this website or any
              information contained within it.
            </p>
          </Section>

          <Section title="6. General Business Terms">
            <p>
              These Terms &amp; Conditions are governed by the laws of India. We reserve the right to update or
              modify these terms at any time without prior notice. Continued use of the website following any
              changes constitutes acceptance of the revised terms.
            </p>
            <p>
              For any questions regarding these terms, please{" "}
              <Link to="/contact" className="text-green underline-offset-4 hover:underline">
                contact us
              </Link>
              .
            </p>
          </Section>
        </div>
      </div>
    </section>
  );
}
