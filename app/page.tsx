
"use client";

import { FormEvent, useState } from "react";
import emailjs from "@emailjs/browser";

const services = [
  {
    number: "01",
    title: "Birth Chart Reading",
    description:
      "Explore your birth chart and learn about the astrological themes associated with your date, time, and place of birth.",
  },
  {
    number: "02",
    title: "Career & Life Guidance",
    description:
      "A thoughtful astrology consultation to reflect on career direction, personal goals, and upcoming choices.",
  },
  {
    number: "03",
    title: "Relationship Insights",
    description:
      "Explore relationship patterns and compatibility through an astrology-based conversation.",
  },
];

export default function Home() {
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setStatus("");

    const formElement = event.currentTarget;
    const form = new FormData(formElement);

    const templateParams = {
      name: String(form.get("name") || ""),
      email: String(form.get("email") || ""),
      phone: String(form.get("phone") || "Not provided"),
      service: String(form.get("topic") || "General enquiry"),
      dob: String(form.get("dob") || "Not provided"),
      birthTime: String(form.get("birthTime") || "Not provided"),
      message: String(form.get("message") || ""),
    };

    try {
      const serviceId =
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;

      const templateId =
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

      const publicKey =
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

      if (!serviceId || !templateId || !publicKey) {
        throw new Error("EmailJS environment variables are missing.");
      }

      if (
        templateId.includes("YOUR_") ||
        publicKey.includes("YOUR_")
      ) {
        throw new Error(
          "EmailJS template ID or public key is not configured."
        );
      }

      await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        publicKey
      );

      setStatus(
        "Thank you! Your enquiry has been sent successfully. We will contact you soon."
      );

      formElement.reset();

    } catch (error) {
      console.error("EmailJS sending error:", error);

      if (
        typeof error === "object" &&
        error !== null &&
        "text" in error &&
        typeof error.text === "string"
      ) {
        setStatus(`EmailJS error: ${error.text}`);
        return;
      }

      if (
        error instanceof Error &&
        error.message.includes("EmailJS")
      ) {
        setStatus(
          "Email setup is incomplete. Please add the EmailJS template ID and public key in .env.local."
        );
        return;
      }

      setStatus(
        "Sorry, we could not send your enquiry. Please try again or contact us directly by email."
      );

    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      {/* Header */}
      <header className="header">
        <a className="brand" href="#home" aria-label="Nidhi Astrology home">
          <span className="brand-mark">✦</span>
          <span>
            Nidhi <em>Astrology</em>
          </span>
        </a>

        <nav>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact" className="nav-cta">
            Book a consultation
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">A MOMENT FOR CLARITY</p>

          <h1>
            Find your path.
            <br />
            <span>Understand your stars.</span>
          </h1>

          <p className="hero-copy">
            Welcome to Nidhi Astrology — a calm space to explore astrology,
            reflect on life’s questions, and discover a fresh perspective.
          </p>

          <a className="button button-gold" href="#contact">
            Book a consultation <span>↗</span>
          </a>

          <p className="hero-note">
            Personalised conversations • Thoughtful guidance
          </p>
        </div>

      </section>

      {/* About */}
      <section className="intro section" id="about">
        <div className="section-kicker">WELCOME</div>

        <h2>
          Sometimes, a new perspective
          <br />
          <i>changes everything.</i>
        </h2>

        <p className="intro-text">
          Astrology can be a meaningful tool for self-reflection. Nidhi
          Astrology offers a welcoming space to discuss your questions and
          explore traditional astrological perspectives with care and clarity.
        </p>

        <div className="values">
          <div>
            <span>☼</span>
            <strong>Personal attention</strong>
            <small>A conversation centred on your questions.</small>
          </div>

          <div>
            <span>✧</span>
            <strong>Thoughtful approach</strong>
            <small>Clear explanations in a welcoming space.</small>
          </div>

          <div>
            <span>☾</span>
            <strong>Respectful guidance</strong>
            <small>Your choices and perspective come first.</small>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services section" id="services">
        <div className="section-kicker">HOW WE CAN CONNECT</div>

        <h2>Explore the possibilities</h2>

        <p className="section-subtitle">
          Choose a topic for your consultation, or get in touch with your own
          question.
        </p>

        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.number}>
              <span className="service-number">{service.number}</span>
              <div className="service-icon">✧</div>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact">
                Enquire now <span>→</span>
              </a>
            </article>
          ))}
        </div>

        <p className="disclaimer">
          Astrology is offered for personal reflection and should not replace
          professional medical, legal, financial, or mental-health advice.
        </p>
      </section>

      {/* Quote */}
      <section className="quote-band">
        <span>✦</span>
        <p>
          “The stars may offer a perspective;
          <br />
          <i>your choices shape your journey.”</i>
        </p>
        <span>✦</span>
      </section>

      {/* Contact */}
      <section className="contact section" id="contact">
        <div className="contact-copy">
          <div className="section-kicker">LET’S TALK</div>

          <h2>
            Your questions
            <br />
            <i>are welcome here.</i>
          </h2>

          <p>
            Share a little about what you would like to discuss. We’ll be in
            touch using the contact details you provide.
          </p>

          <div className="contact-detail">
            <span>✉</span>
            <div>
              <small>EMAIL</small>
              <strong>Jcrnidhi@gmail.com</strong>
            </div>
          </div>

          <div className="contact-detail">
            <span>☏</span>
            <div>
              <small>PHONE / WHATSAPP</small>
              <strong>9512795492</strong>
            </div>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <label>
            Your name
            <input
              name="name"
              type="text"
              placeholder="Enter your name"
              required
            />
          </label>

          <div className="form-row">
            <label>
              Email address
              <input
                type="email"
                name="email"
                placeholder="you@example.com"
                required
              />
            </label>

            <label>
              Phone number
              <input
                type="tel"
                name="phone"
                placeholder="Optional"
              />
            </label>
          </div>

          {/* Birth details */}
          <div className="form-row">
            <label>
              Date of Birth
              <input type="date" name="dob" />
            </label>

            <label>
              Time of Birth
              <input type="time" name="birthTime" />
            </label>
          </div>

          <label>
            What would you like to discuss?
            <select name="topic" defaultValue="Birth Chart Reading">
              <option>Birth Chart Reading</option>
              <option>Career &amp; Life Guidance</option>
              <option>Relationship Insights</option>
              <option>Other question</option>
            </select>
          </label>

          <label>
            Your message
            <textarea
              name="message"
              rows={4}
              placeholder="Tell us briefly how we can help..."
              required
            />
          </label>

          <button
            className="button button-dark"
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send enquiry"} <span>↗</span>
          </button>

          {status && (
            <p className="form-status" role="status">
              {status}
            </p>
          )}

          <small className="privacy-note">
            Your details are used only to respond to your enquiry. Please avoid
            sharing sensitive personal information.
          </small>
        </form>
      </section>

      {/* Footer */}
      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">✦</span>
          <span>
            Nidhi <em>Astrology</em>
          </span>
        </a>

        <p>Thoughtful conversations for your journey.</p>

        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Nidhi Astrology</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
