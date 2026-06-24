import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Phone, MessageCircle, X, Plus } from "lucide-react";
import { SITE } from "@/lib/site-data";

export function StickyContact() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 420);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.6 }}
          className="fixed bottom-6 right-5 z-50 flex flex-col items-end gap-3"
        >
          <AnimatePresence>
            {open && (
              <>
                <motion.a
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: 0.05 }}
                  href={`https://wa.me/${SITE.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-full bg-green px-4 py-3 text-sm font-semibold text-primary-foreground shadow-green"
                >
                  <MessageCircle className="h-5 w-5" /> WhatsApp
                </motion.a>
                <motion.a
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  href={`tel:+91${SITE.phones[0]}`}
                  className="flex items-center gap-2 rounded-full glass px-4 py-3 text-sm font-semibold text-foreground"
                >
                  <Phone className="h-5 w-5 text-green" /> Call Now
                </motion.a>
              </>
            )}
          </AnimatePresence>

          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Contact options"
            className="grid h-14 w-14 place-items-center rounded-full bg-[var(--gradient-green)] text-primary-foreground shadow-green transition-transform hover:scale-105"
          >
            <motion.span animate={{ rotate: open ? 135 : 0 }} transition={{ duration: 0.3 }}>
              {open ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
            </motion.span>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
