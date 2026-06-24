import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS, SITE } from "@/lib/site-data";

export function Footer() {
  return (
    <footer className="border-t border-border bg-[var(--gradient-ink)]">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {SITE.fullName}. Premium German uPVC and Aluminium doors & windows, engineered for India.
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-green">Navigate</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {NAV_LINKS.map((item) =>
                item.type === "route" ? (
                  <li key={item.label}>
                    <Link to={item.to} className="text-foreground/75 transition-colors hover:text-green">
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={item.label}>
                    <a
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-foreground/75 transition-colors hover:text-green"
                    >
                      {item.label}
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-green">{SITE.office.label}</h4>
            <p className="mt-5 flex gap-2 text-sm leading-relaxed text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green" />
              <span>{SITE.office.lines.join(" ")}</span>
            </p>
            <h4 className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-green">{SITE.factory.label}</h4>
            <p className="mt-3 flex gap-2 text-sm leading-relaxed text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-green" />
              <span>{SITE.factory.lines.join(" ")}</span>
            </p>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-green">Talk to us</h4>
            <ul className="mt-5 space-y-3 text-sm">
              {SITE.phones.map((p) => (
                <li key={p}>
                  <a
                    href={`tel:+91${p}`}
                    className="inline-flex items-center gap-2 text-foreground/75 transition-colors hover:text-green"
                  >
                    <Phone className="h-4 w-4 text-green" />
                    +91 {p}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>© 2026 INFENSOL. All Rights Reserved.</p>
          <nav className="flex items-center gap-5">
            <Link to="/privacy" className="transition-colors hover:text-green">
              Privacy Policy
            </Link>
            <Link to="/terms" className="transition-colors hover:text-green">
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
