import { useEffect, useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, ArrowUpRight, ArrowRight } from "lucide-react";
import { Logo } from "./Logo";
import { NAV_LINKS } from "@/lib/site-data";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass py-3 shadow-elegant" : "py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" onClick={() => setOpen(false)} aria-label="INFENSOL home">
          <Logo />
        </Link>

        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) =>
            item.type === "route" ? (
              <li key={item.label}>
                <Link
                  to={item.to}
                  className="group relative text-sm font-medium text-foreground/80 transition-colors hover:text-foreground"
                  activeProps={{ className: "text-green" }}
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {item.label}
                  <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-green transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ) : (
              <li key={item.label}>
                <a
                  href={item.to}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 text-sm font-medium text-foreground/80 transition-colors hover:text-green"
                >
                  {item.label}
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </li>
            ),
          )}
        </ul>

        <Link
          to="/contact"
          className="group relative hidden items-center gap-2 overflow-hidden rounded-full border-2 border-green/70 bg-green/10 px-8 py-3.5 text-sm font-semibold text-green shadow-[0_0_28px_-6px_oklch(0.72_0.19_140/0.7)] backdrop-blur-sm transition-all duration-300 hover:border-green hover:bg-green hover:text-primary-foreground hover:shadow-[0_0_40px_-4px_oklch(0.72_0.19_140/0.9)] hover:scale-105 lg:inline-flex"
        >
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
          />
          <span className="relative">Get Quote</span>
          <ArrowRight className="relative h-4 w-4 transition-transform group-hover:translate-x-1" />
        </Link>

        <button
          className="grid h-10 w-10 place-items-center rounded-full glass lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="glass mx-4 mt-3 overflow-hidden rounded-2xl p-2 lg:hidden"
          >
            <ul className="flex flex-col">
              {NAV_LINKS.map((item) =>
                item.type === "route" ? (
                  <li key={item.label}>
                    <Link
                      to={item.to}
                      onClick={() => setOpen(false)}
                      className="block rounded-xl px-4 py-3.5 text-base font-medium text-foreground/90 transition-colors hover:bg-muted hover:text-green"
                      activeProps={{ className: "text-green" }}
                      activeOptions={{ exact: item.to === "/" }}
                    >
                      {item.label}
                    </Link>
                  </li>
                ) : (
                  <li key={item.label}>
                    <a
                      href={item.to}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setOpen(false)}
                      className="flex items-center justify-between rounded-xl px-4 py-3.5 text-base font-medium text-foreground/90 transition-colors hover:bg-muted hover:text-green"
                    >
                      {item.label}
                      <ArrowUpRight className="h-4 w-4 opacity-60" />
                    </a>
                  </li>
                ),
              )}
              <li className="p-2">
                <Link
                  to="/contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl bg-[var(--gradient-green)] px-4 py-3.5 text-center text-base font-semibold text-primary-foreground"
                >
                  Get Quote
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
