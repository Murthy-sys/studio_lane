import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { IMG } from "../images";

// Two rows of imagery that slide opposite directions as you scroll —
// a kinetic, editorial moodboard strip.
export default function Gallery() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x1 = useTransform(scrollYProgress, [0, 1], ["2%", "-18%"]);
  const x2 = useTransform(scrollYProgress, [0, 1], ["-18%", "2%"]);

  const top = IMG.gallery.slice(0, 3);
  const bottom = IMG.gallery.slice(3, 6);

  return (
    <section className="gallery" ref={ref}>
      <div className="gallery__label">
        <span>Texture</span>
        <span>·</span>
        <span>Light</span>
        <span>·</span>
        <span>Material</span>
        <span>·</span>
        <span>Detail</span>
      </div>
      <motion.div className="gallery__row" style={{ x: x1 }}>
        {[...top, ...top].map((im, i) => (
          <div className="gallery__item" key={`t${i}`}>
            <img
              src={im.src}
              srcSet={im.srcSet}
              sizes="(max-width: 820px) 74vw, 30vw"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </motion.div>
      <motion.div className="gallery__row" style={{ x: x2 }}>
        {[...bottom, ...bottom].map((im, i) => (
          <div className="gallery__item" key={`b${i}`}>
            <img
              src={im.src}
              srcSet={im.srcSet}
              sizes="(max-width: 820px) 74vw, 30vw"
              alt=""
              loading="lazy"
              decoding="async"
            />
          </div>
        ))}
      </motion.div>
    </section>
  );
}
