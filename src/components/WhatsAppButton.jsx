import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { waLink } from "../config";

// Floating WhatsApp launcher with a little nudge bubble.
export default function WhatsAppButton() {
  const [show, setShow] = useState(false);
  const [tip, setTip] = useState(false);

  useEffect(() => {
    const t1 = setTimeout(() => setShow(true), 1200);
    const t2 = setTimeout(() => setTip(true), 3500);
    const t3 = setTimeout(() => setTip(false), 11000);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="wa"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0, opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 18 }}
        >
          <AnimatePresence>
            {tip && (
              <motion.div
                className="wa__tip glass"
                initial={{ opacity: 0, x: 16, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: 16, scale: 0.9 }}
              >
                <button className="wa__tip-close" onClick={() => setTip(false)}>
                  <X size={13} />
                </button>
                Got a space in mind? Chat with us 👋
              </motion.div>
            )}
          </AnimatePresence>

          <a
            className="wa__btn"
            href={waLink()}
            target="_blank"
            rel="noreferrer"
            aria-label="Chat on WhatsApp"
            onMouseEnter={() => setTip(true)}
          >
            <span className="wa__pulse" />
            <svg viewBox="0 0 32 32" width="28" height="28" fill="currentColor">
              <path d="M16.04 4C9.96 4 5.02 8.94 5.02 15.02c0 1.94.51 3.83 1.48 5.5L4.9 27l6.66-1.74a11 11 0 0 0 4.48.96h.01c6.08 0 11.02-4.94 11.02-11.02C27.07 8.94 22.12 4 16.04 4Zm6.46 15.77c-.27.76-1.58 1.46-2.18 1.5-.56.04-1.27.27-4.27-.94-3.62-1.46-5.9-5.16-6.08-5.4-.18-.24-1.46-1.94-1.46-3.7 0-1.76.92-2.62 1.25-2.98.32-.36.7-.45.94-.45.23 0 .47 0 .67.01.22.01.5-.08.78.6.27.66.93 2.28 1.01 2.45.08.16.13.36.02.6-.11.24-.16.39-.32.6-.16.2-.34.45-.48.6-.16.16-.33.34-.14.66.18.32.82 1.36 1.77 2.2 1.22 1.08 2.25 1.42 2.57 1.58.32.16.5.13.69-.08.18-.2.79-.92 1-.24.2-.32.41-.27.68-.16.27.1 1.72.81 2.02.96.3.16.5.24.57.36.07.13.07.76-.2 1.52Z" />
            </svg>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
