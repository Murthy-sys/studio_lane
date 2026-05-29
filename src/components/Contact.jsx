import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, MessageCircle, Mail, MapPin, CheckCircle2, Loader2 } from "lucide-react";
import Reveal from "./Reveal";
import MagneticButton from "./MagneticButton";
import { SITE, waLink } from "../config";

const SERVICES = ["Residential", "Workspace", "Retail", "Not sure yet"];

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error
  const [service, setService] = useState("Residential");
  const [error, setError] = useState("");

  const onSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    setError("");

    const form = e.target;
    const data = new FormData(form);
    data.append("access_key", SITE.web3formsAccessKey);
    data.append("service_interest", service);
    data.append("subject", `New enquiry · ${service} · Studio Lane`);
    data.append("from_name", "Studio Lane Website");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const json = await res.json();
      if (json.success) {
        setStatus("done");
        form.reset();
      } else {
        setStatus("error");
        setError(json.message || "Something went wrong. Try WhatsApp instead.");
      }
    } catch {
      setStatus("error");
      setError("Network error. Please try WhatsApp instead.");
    }
  };

  return (
    <section className="pad contact" id="contact">
      <div className="container contact__grid">
        <div className="contact__intro">
          <Reveal>
            <span className="eyebrow">
              <span className="dot" /> Let's talk
            </span>
            <h2 className="section-title">
              Tell us about <br />
              <span className="gradient-text">your space.</span>
            </h2>
            <p className="section-lead">
              Send a message and we'll reply within one business day with next
              steps — or skip the form and ping us on WhatsApp right now.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="contact__channels">
              <a className="contact__channel glass" href={waLink()} target="_blank" rel="noreferrer">
                <MessageCircle size={20} />
                <div>
                  <strong>WhatsApp</strong>
                  <span>Fastest reply</span>
                </div>
              </a>
              <a className="contact__channel glass" href={`mailto:${SITE.email}`}>
                <Mail size={20} />
                <div>
                  <strong>Email</strong>
                  <span>{SITE.email}</span>
                </div>
              </a>
              <div className="contact__channel glass">
                <MapPin size={20} />
                <div>
                  <strong>Studio</strong>
                  <span>Hyderabad, IN</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="contact__formwrap">
          <form className="contact__form glass" onSubmit={onSubmit}>
            <AnimatePresence mode="wait">
              {status === "done" ? (
                <motion.div
                  key="done"
                  className="contact__success"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <CheckCircle2 size={46} />
                  <h3>Message sent.</h3>
                  <p>Thanks — we'll be in touch within one business day.</p>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    onClick={() => setStatus("idle")}
                  >
                    Send another
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <div className="field">
                    <label>I'm interested in</label>
                    <div className="chips">
                      {SERVICES.map((s) => (
                        <button
                          type="button"
                          key={s}
                          className={`chip ${service === s ? "chip--on" : ""}`}
                          onClick={() => setService(s)}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="field-row">
                    <div className="field">
                      <label htmlFor="name">Name</label>
                      <input id="name" name="name" required placeholder="Your name" />
                    </div>
                    <div className="field">
                      <label htmlFor="email">Email</label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        placeholder="you@email.com"
                      />
                    </div>
                  </div>

                  <div className="field">
                    <label htmlFor="phone">Phone (optional)</label>
                    <input id="phone" name="phone" placeholder="+91 ..." />
                  </div>

                  <div className="field">
                    <label htmlFor="message">Project details</label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      placeholder="Tell us about the space, size, timeline and budget..."
                    />
                  </div>

                  {/* anti-spam honeypot */}
                  <input
                    type="checkbox"
                    name="botcheck"
                    tabIndex={-1}
                    style={{ display: "none" }}
                  />

                  {status === "error" && (
                    <p className="contact__err">{error}</p>
                  )}

                  <div className="contact__actions">
                    <MagneticButton
                      as="button"
                      type="submit"
                      className="btn btn-primary"
                      strength={0.3}
                      disabled={status === "sending"}
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 size={18} className="spin" /> Sending…
                        </>
                      ) : (
                        <>
                          Send message <Send size={17} />
                        </>
                      )}
                    </MagneticButton>
                    <a
                      href={waLink()}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-ghost"
                    >
                      <MessageCircle size={17} /> WhatsApp instead
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
