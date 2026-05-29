import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { IMG } from "../images";

// An interactive "index" of capabilities. Words stay still; hovering one
// dims the rest and floats a live project image alongside the cursor.
const ITEMS = [
  { word: "Residential", meta: "Homes & villas", media: IMG.work[0] },
  { word: "Workspaces", meta: "Offices & studios", media: IMG.services.workspace },
  { word: "Retail", meta: "Stores & F&B", media: IMG.services.retail },
  { word: "Hospitality", meta: "Stays & spas", media: IMG.gallery[3] },
  { word: "Modular Build", meta: "Off-site precision", media: IMG.gallery[0] },
  { word: "Turnkey Delivery", meta: "Concept to keys", media: IMG.gallery[1] },
];

export default function Marquee() {
  const [active, setActive] = useState(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 350, damping: 32, mass: 0.4 });
  const y = useSpring(my, { stiffness: 350, damping: 32, mass: 0.4 });

  const onMove = (e) => {
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  return (
    <section
      className="cap"
      id="capabilities"
      aria-label="What we design"
      onMouseMove={onMove}
    >
      <div className="container">
        <span className="eyebrow">
          <span className="dot" /> What we design
        </span>

        <ul
          className={`cap__list ${active !== null ? "cap__list--hovering" : ""}`}
        >
          {ITEMS.map((it, i) => (
            <motion.li
              key={it.word}
              className="cap__row"
              onMouseEnter={() => setActive(i)}
              onMouseLeave={() => setActive(null)}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.6,
                delay: (i % 3) * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <a href="#work" className="cap__link">
                <span className="cap__index">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="cap__word" data-text={it.word}>
                  {it.word}
                </span>
                {/* inline thumbnail — only shows on mobile, where hover can't */}
                <span className="cap__thumb" aria-hidden>
                  <img
                    src={it.media.src}
                    srcSet={it.media.srcSet}
                    sizes="(max-width: 480px) 90vw, 100vw"
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="cap__meta">{it.meta}</span>
                <span className="cap__arrow">
                  <ArrowUpRight size={28} />
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      </div>

      {/* Floating preview that trails the cursor */}
      <motion.div className="cap__cursor" style={{ x, y }} aria-hidden>
        <AnimatePresence>
          {active !== null && (
            <motion.div
              className="cap__preview"
              key={active}
              initial={{ opacity: 0, scale: 0.82, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: -3 }}
              exit={{ opacity: 0, scale: 0.82, rotate: 4 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={ITEMS[active].media.src}
                srcSet={ITEMS[active].media.srcSet}
                sizes="360px"
                alt=""
                decoding="async"
              />
              <span className="cap__preview-tag">View work</span>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
