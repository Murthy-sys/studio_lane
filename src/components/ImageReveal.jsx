import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

// Cinematic image: clip-path wipe on enter + subtle scroll parallax-zoom.
export default function ImageReveal({
  src,
  srcSet,
  sizes,
  alt = "",
  className = "",
  parallax = 12,
  rounded = true,
}) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [`-${parallax}%`, `${parallax}%`]);

  return (
    <motion.div
      ref={ref}
      className={`imgreveal ${rounded ? "imgreveal--round" : ""} ${className}`}
      initial={{ clipPath: "inset(100% 0 0 0)" }}
      whileInView={{ clipPath: "inset(0% 0 0 0)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, ease: [0.76, 0, 0.24, 1] }}
    >
      <motion.img
        src={src}
        srcSet={srcSet}
        sizes={sizes}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ y, scale: 1.25 }}
        draggable={false}
      />
    </motion.div>
  );
}
