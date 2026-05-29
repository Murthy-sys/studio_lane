import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { IMG } from "../images";

export default function Portfolio() {
  return (
    <section className="pad work" id="work">
      <div className="container">
        <div className="work__head">
          <Reveal>
            <span className="eyebrow">
              <span className="dot" /> Selected work
            </span>
            <h2 className="section-title">
              Spaces we're <span className="gradient-text">proud of</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <a href="#contact" className="btn btn-ghost">
              See the full archive <ArrowUpRight size={17} />
            </a>
          </Reveal>
        </div>

        <div className="work__grid">
          {IMG.work.map((p, i) => (
            <Reveal
              key={p.title}
              delay={i * 0.07}
              className={i % 3 === 0 ? "work__cell wide" : "work__cell"}
            >
              <motion.a
                href="#contact"
                className="work__card"
                whileHover="hover"
                initial="rest"
                animate="rest"
              >
                <div className="work__media">
                  <motion.img
                    src={p.src}
                    srcSet={p.srcSet}
                    sizes="(max-width: 820px) 92vw, (max-width: 1024px) 50vw, 600px"
                    alt={p.title}
                    loading="lazy"
                    decoding="async"
                    variants={{ rest: { scale: 1 }, hover: { scale: 1.08 } }}
                    transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <span className="work__badge">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                </div>
                <div className="work__meta">
                  <div>
                    <h3>{p.title}</h3>
                    <span>{p.cat}</span>
                  </div>
                  <motion.span
                    className="work__arrow"
                    variants={{
                      rest: { x: 0, y: 0, opacity: 0.6 },
                      hover: { x: 5, y: -5, opacity: 1 },
                    }}
                  >
                    <ArrowUpRight size={24} />
                  </motion.span>
                </div>
              </motion.a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
