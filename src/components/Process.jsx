import Reveal from "./Reveal";

const STEPS = [
  {
    n: "01",
    title: "Discover",
    desc: "We map how you live or work — needs, rituals, budget, timeline. A site scan turns into a brief with intent.",
  },
  {
    n: "02",
    title: "Design",
    desc: "Concept, 3D walkthroughs and material palettes. You approve every decision before a single module is cut.",
  },
  {
    n: "03",
    title: "Build",
    desc: "Modules are precision-fabricated off-site for quality and speed, then assembled with minimal disruption.",
  },
  {
    n: "04",
    title: "Reveal",
    desc: "Snag-free handover, styling and a care guide. We stay on call long after the keys change hands.",
  },
];

export default function Process() {
  return (
    <section className="pad process" id="process">
      <div className="container">
        <Reveal>
          <span className="eyebrow">
            <span className="dot" /> How it works
          </span>
          <h2 className="section-title">
            A process you can <span className="gradient-text">actually see</span>
            .
          </h2>
        </Reveal>

        <div className="process__grid">
          <div className="process__line" />
          {STEPS.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.08}>
              <div className="process__step glass">
                <span className="process__n">{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
