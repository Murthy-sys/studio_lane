import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { ShieldCheck, Timer, Leaf, Gem } from "lucide-react";
import Reveal from "./Reveal";
import ImageReveal from "./ImageReveal";
import { IMG } from "../images";

const PILLARS = [
  { icon: ShieldCheck, t: "Fixed-price clarity", d: "Every quote is itemised and locked. No surprise line-items at handover." },
  { icon: Timer, t: "Built for speed", d: "Off-site modular fabrication cuts on-site time by up to 40%." },
  { icon: Leaf, t: "Sustainable by default", d: "Low-VOC finishes, FSC-certified materials, near-zero site waste." },
  { icon: Gem, t: "Crafted to last", d: "In-house artisans and a 5-year workmanship warranty on every build." },
];

const COUNTERS = [
  { to: 480, suffix: "+", label: "Spaces delivered" },
  { to: 14, suffix: " yrs", label: "Of craft" },
  { to: 98, suffix: "%", label: "On-time handover" },
  { to: 4.9, suffix: "★", label: "Client rating", decimals: 1 },
];

function Counter({ to, suffix = "", decimals = 0 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let raf;
    const start = performance.now();
    const dur = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(to * eased);
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to]);

  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
}

export default function Stats() {
  return (
    <section className="pad studio" id="studio">
      <div className="container">
        <div className="studio__top">
          <Reveal>
            <span className="eyebrow">
              <span className="dot" /> Why Studio Lane
            </span>
            <h2 className="section-title">
              Premium, without the <span className="gradient-text">guesswork</span>.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="section-lead">
              We removed everything that makes interiors stressful — vague
              quotes, blown timelines, mystery materials — and kept only the
              craft.
            </p>
          </Reveal>
        </div>

        <div className="studio__counters glass">
          {COUNTERS.map((c) => (
            <div key={c.label} className="studio__counter">
              <strong className="gradient-text">
                <Counter to={c.to} suffix={c.suffix} decimals={c.decimals || 0} />
              </strong>
              <span>{c.label}</span>
            </div>
          ))}
        </div>

        <div className="studio__feature">
          <ImageReveal
            src={IMG.studio.src}
            srcSet={IMG.studio.srcSet}
            sizes="(max-width: 820px) 92vw, 50vw"
            alt="Inside a Studio Lane project"
            className="studio__photo"
          />
          <div className="studio__pillars">
            {PILLARS.map((p, i) => (
              <Reveal key={p.t} delay={i * 0.07}>
                <div className="studio__pillar">
                  <div className="studio__pillar-icon">
                    <p.icon size={22} />
                  </div>
                  <div>
                    <h3>{p.t}</h3>
                    <p>{p.d}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
