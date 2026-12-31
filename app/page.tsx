
"use client";

import { FormEvent, useState } from "react";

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

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus("");

    const form = new FormData(event.currentTarget);

    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const phone = String(form.get("phone") || "");
    const dob = String(form.get("dob") || "");
    const birthTime = String(form.get("birthTime") || "");
    const topic = String(form.get("topic") || "General enquiry");
    const message = String(form.get("message") || "");

    const businessEmail = "sweta28chaurasiya@gmail.com";

    const subject = encodeURIComponent(
      `Nidhi Astrology enquiry from ${name}`
    );

    const body = encodeURIComponent(
      `Name: ${name}
Email: ${email}
Phone: ${phone}
Date of Birth: ${dob || "Not provided"}
Time of Birth: ${birthTime || "Not provided"}
Topic: ${topic}

Message:
${message}`
    );

    // if (businessEmail === "YOUR_EMAIL@example.com") {
    //   setStatus(
    //     "The form is ready. Add your real business email in app/page.tsx to receive enquiries."
    //   );
    //   setLoading(false);
    //   return;
    // }

    window.location.href = `mailto:${businessEmail}?subject=${subject}&body=${body}`;

    setStatus(
      "Your email app should open with your enquiry. Please send the email to complete your request."
    );

    setLoading(false);
    event.currentTarget.reset();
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
        <div className="hero-stars" aria-hidden="true">
          ✧　·　✦　　　·　✧
        </div>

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

        <div className="moon-art" aria-hidden="true">
          <div className="moon">☾</div>
          <span className="orbit orbit-one"></span>
          <span className="orbit orbit-two"></span>
          <span className="orbit-star star-one">✦</span>
          <span className="orbit-star star-two">✧</span>
          <span className="orbit-star star-three">·</span>
        </div>

        <div className="hero-bottom">
          <span>✦</span> YOUR JOURNEY, YOUR UNIVERSE <span>✦</span>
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
              <strong>sweta28chaurasiya@gmail.com</strong>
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

          {/* New birth details fields */}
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
            {loading ? "Please wait..." : "Send enquiry"} <span>↗</span>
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
