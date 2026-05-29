import { Quote } from "lucide-react";
import Reveal from "./Reveal";

const QUOTES = [
  {
    text: "They handed over two days early. The modular kitchen alone changed how we use the whole apartment.",
    name: "Ananya R.",
    role: "Homeowner · Jubilee Hills",
  },
  {
    text: "Our office went from lease to launch in five weeks without us lifting a finger. Genuinely futuristic process.",
    name: "Karthik M.",
    role: "Founder · Nimbus",
  },
  {
    text: "Every rupee was accounted for up front. The store's been open a year and still looks like opening day.",
    name: "Sara V.",
    role: "Retail Owner · Bandra",
  },
];

export default function Testimonials() {
  return (
    <section className="pad quotes">
      <div className="container">
        <Reveal>
          <span className="eyebrow">
            <span className="dot" /> Word on the street
          </span>
          <h2 className="section-title">
            Loved by the people who <span className="gradient-text">live in it</span>.
          </h2>
        </Reveal>

        <div className="quotes__grid">
          {QUOTES.map((q, i) => (
            <Reveal key={q.name} delay={i * 0.1}>
              <figure className="quotes__card glass">
                <Quote className="quotes__icon" size={26} />
                <blockquote>{q.text}</blockquote>
                <figcaption>
                  <span className="quotes__avatar">{q.name[0]}</span>
                  <div>
                    <strong>{q.name}</strong>
                    <span>{q.role}</span>
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
