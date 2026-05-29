import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { IMG } from "../images";

const line = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } },
};
const word = {
  hidden: { y: "110%", opacity: 0 },
  show: { y: "0%", opacity: 1, transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] } },
};

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yImg = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const scaleImg = useTransform(scrollYProgress, [0, 1], [1.05, 1.22]);
  const yContent = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const opacity = useTransform(scrollYProgress, [0, 0.85], [1, 0]);

  return (
    <section className="hero theme-dark" id="top" ref={ref}>
      {/* Cinematic background image */}
      <motion.div className="hero__bg" style={{ y: yImg, scale: scaleImg }}>
        <img
          src={IMG.hero.src}
          srcSet={IMG.hero.srcSet}
          sizes="100vw"
          fetchPriority="high"
          decoding="async"
          alt="A beautifully designed modern living space"
        />
      </motion.div>
      <div className="hero__veil" />

      <motion.div
        className="container hero__inner"
        style={{ y: yContent, opacity }}
      >
        <motion.div
          className="eyebrow"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
        >
          <span className="dot" /> Design-to-delivery studio · est. 2010
        </motion.div>

        <motion.h1
          className="hero__title"
          variants={line}
          initial="hidden"
          animate="show"
        >
          <span className="hero__row">
            {["Spaces", "that", "feel"].map((w, i) => (
              <span className="hero__mask" key={i}>
                <motion.span variants={word} className="hero__word">{w}</motion.span>
              </span>
            ))}
          </span>
          <span className="hero__row">
            <span className="hero__mask">
              <motion.span variants={word} className="hero__word italic gradient-text">
                impossibly
              </motion.span>
            </span>
            <span className="hero__mask">
              <motion.span variants={word} className="hero__word">alive.</motion.span>
            </span>
          </span>
        </motion.h1>

        <motion.p
          className="hero__lead"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          Studio Lane crafts modular interiors for homes, workspaces and retail —
          precision-built off-site, styled to perfection, delivered on time.
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.12 }}
        >
          <MagneticButton href="#contact" className="btn btn-primary">
            Start your project <ArrowUpRight size={18} />
          </MagneticButton>
          <MagneticButton href="#work" className="btn btn-ghost">
            <Play size={16} /> View our work
          </MagneticButton>
        </motion.div>

      </motion.div>

      <div className="hero__scroll">
        <span /> scroll to explore
      </div>
    </section>
  );
}
