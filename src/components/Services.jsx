import { motion } from "framer-motion";
import { Home, Building2, Store, ArrowUpRight } from "lucide-react";
import Reveal from "./Reveal";
import { IMG } from "../images";

const SERVICES = [
  {
    icon: Home,
    title: "Residential",
    img: IMG.services.residential,
    desc: "Homes engineered around how your family actually lives — adaptive modular cores, smart storage, light-first layouts.",
    tags: ["Apartments", "Villas", "Renovations"],
  },
  {
    icon: Building2,
    title: "Workspaces",
    img: IMG.services.workspace,
    desc: "Offices that flex with your team. Acoustic zoning, plug-and-play systems and a build cadence that never pauses your business.",
    tags: ["Startups", "HQs", "Studios"],
  },
  {
    icon: Store,
    title: "Retail",
    img: IMG.services.retail,
    desc: "Brand-charged environments that move product. Fixtures, lighting and flow tuned to convert footfall into sales.",
    tags: ["Flagships", "Pop-ups", "F&B"],
  },
];

export default function Services() {
  return (
    <section className="pad services" id="services">
      <div className="container">
        <div className="services__head">
          <Reveal>
            <span className="eyebrow">
              <span className="dot" /> What we build
            </span>
            <h2 className="section-title">
              Three disciplines.
              <br />
              <span className="gradient-text">One obsessive studio.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-lead">
              Every project runs through the same modular system — so quality,
              cost and timeline stay predictable, whatever the scale.
            </p>
          </Reveal>
        </div>

        <div className="services__grid">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.1}>
              <article className="service">
                {/* cinematic clip-wipe + zoom-out reveal on scroll */}
                <motion.div
                  className="service__img"
                  initial={{ clipPath: "inset(0 0 100% 0)" }}
                  whileInView={{ clipPath: "inset(0 0 0% 0)" }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
                >
                  <motion.img
                    src={s.img.src}
                    srcSet={s.img.srcSet}
                    sizes="(max-width: 820px) 92vw, 33vw"
                    alt={s.title}
                    loading="lazy"
                    decoding="async"
                    initial={{ scale: 1.4 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: "-60px" }}
                    transition={{ duration: 1.3, ease: [0.22, 1, 0.36, 1] }}
                  />
                  <span className="service__num">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="service__icon">
                    <s.icon size={22} />
                  </span>
                  <span className="service__peek">
                    Explore <ArrowUpRight size={15} />
                  </span>
                </motion.div>

                <div className="service__body">
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                  <div className="service__tags">
                    {s.tags.map((t) => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                  <a href="#contact" className="service__link">
                    Explore {s.title.toLowerCase()} <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
