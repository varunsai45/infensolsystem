import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Logo } from "./Logo";

/**
 * Premium first-paint loading screen with the INFENSOL logo.
 * Self-dismisses once the window has loaded (or after a short max wait).
 */
export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    const finish = () => {
      timer = setTimeout(() => setDone(true), 550);
    };
    if (document.readyState === "complete") {
      finish();
    } else {
      window.addEventListener("load", finish, { once: true });
    }
    const max = setTimeout(() => setDone(true), 2600);
    return () => {
      clearTimeout(timer);
      clearTimeout(max);
      window.removeEventListener("load", finish);
    };
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] grid place-items-center bg-[var(--gradient-ink)]"
        >
          <div className="flex flex-col items-center">
            <motion.div
              initial={{ opacity: 0, y: 12, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Logo className="h-10" showTagline />
            </motion.div>
            <div className="mt-8 h-px w-44 overflow-hidden rounded-full bg-foreground/10">
              <motion.div
                className="h-full w-1/3 rounded-full bg-[var(--gradient-green)]"
                animate={{ x: ["-120%", "320%"] }}
                transition={{ duration: 1.1, repeat: Infinity, ease: "easeInOut" }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
