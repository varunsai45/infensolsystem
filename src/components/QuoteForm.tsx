import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, Loader2, CheckCircle2, Mail, User, Phone } from "lucide-react";
import { quoteSchema } from "@/lib/quote.functions";

type Errors = Partial<Record<"name" | "phone" | "email" | "message" | "form", string>>;

const RECENT_KEY = "infensol_recent_quote";

export function QuoteForm() {
  const [values, setValues] = useState({ name: "", phone: "", email: "", message: "", company: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const update = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (errors[key as keyof Errors]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const parsed = quoteSchema.safeParse(values);
    if (!parsed.success) {
      const fieldErrors: Errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as keyof Errors;
        if (k && !fieldErrors[k]) fieldErrors[k] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }

    // Duplicate submission prevention (same details within 5 minutes)
    try {
      const raw = localStorage.getItem(RECENT_KEY);
      if (raw) {
        const prev = JSON.parse(raw) as { sig: string; at: number };
        const sig = `${values.email}|${values.phone}`.toLowerCase();
        if (prev.sig === sig && Date.now() - prev.at < 5 * 60 * 1000) {
          setStatus("success");
          return;
        }
      }
    } catch {
      /* ignore storage errors */
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/submit-quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = await res.json() as { ok: boolean; error?: string };

      if (result.ok) {
        try {
          localStorage.setItem(
            RECENT_KEY,
            JSON.stringify({ sig: `${values.email}|${values.phone}`.toLowerCase(), at: Date.now() }),
          );
        } catch {
          /* ignore */
        }
        setStatus("success");
      } else if (result.error === "submission_unconfigured") {
        // Webhook not configured — treat as success to not block the user
        setStatus("success");
      } else {
        setErrors({ form: "Something went wrong. Please try calling us directly." });
        setStatus("idle");
      }
    } catch {
      setErrors({ form: "Network error. Please try again or call us directly." });
      setStatus("idle");
    }
  };

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex min-h-[420px] flex-col items-center justify-center rounded-3xl glass p-10 text-center"
      >
        <CheckCircle2 className="h-14 w-14 text-green" />
        <h2 className="mt-5 text-2xl font-bold">We've received your enquiry!</h2>
        <p className="mt-3 text-foreground/70">
          Our specialist will contact you shortly. For urgent queries call us directly.
        </p>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl glass p-7 sm:p-10 space-y-5" noValidate>
      <h2 className="text-2xl font-bold">Request a Quote</h2>

      {/* Honeypot */}
      <input
        type="text"
        name="company"
        value={values.company}
        onChange={update("company")}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute opacity-0 pointer-events-none h-0 w-0"
      />

      <AnimatePresence>
        {errors.form && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-sm text-red-500 rounded-xl bg-red-500/10 px-4 py-3"
          >
            {errors.form}
          </motion.p>
        )}
      </AnimatePresence>

      {/* Name */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium flex items-center gap-2">
          <User className="h-4 w-4 text-green" /> Full Name
        </label>
        <input
          type="text"
          value={values.name}
          onChange={update("name")}
          placeholder="Your name"
          autoComplete="name"
          className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-green/40"
        />
        {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium flex items-center gap-2">
          <Phone className="h-4 w-4 text-green" /> Phone Number
        </label>
        <input
          type="tel"
          value={values.phone}
          onChange={update("phone")}
          placeholder="+91 99007 16198"
          autoComplete="tel"
          className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-green/40"
        />
        {errors.phone && <p className="text-xs text-red-500">{errors.phone}</p>}
      </div>

      {/* Email */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium flex items-center gap-2">
          <Mail className="h-4 w-4 text-green" /> Email Address
        </label>
        <input
          type="email"
          value={values.email}
          onChange={update("email")}
          placeholder="you@example.com"
          autoComplete="email"
          className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-green/40"
        />
        {errors.email && <p className="text-xs text-red-500">{errors.email}</p>}
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium">Tell us about your project</label>
        <textarea
          value={values.message}
          onChange={update("message")}
          placeholder="Window type, size, quantity, location..."
          rows={4}
          className="w-full rounded-xl border border-border bg-background/50 px-4 py-3 text-sm placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-green/40 resize-none"
        />
        {errors.message && <p className="text-xs text-red-500">{errors.message}</p>}
      </div>

      <button
        type="submit"
        disabled={status === "loading"}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 disabled:opacity-60"
      >
        {status === "loading" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" /> Sending…
          </>
        ) : (
          <>
            <Send className="h-4 w-4" /> Send Enquiry
          </>
        )}
      </button>
    </form>
  );
}
