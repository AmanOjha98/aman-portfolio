"use client";

import { useEffect, useState } from "react";

const roles = [
  {
    company: "Tractable.ai",
    role: "Software Engineer · Full-stack",
    period: "2025 — Present",
    overview:
      "I work across the product and platform layers of insurance workflows, helping turn complex assessment requirements into dependable capture and underwriting experiences.",
    points: [
      "Redesigned property capture flows around the way users assess damage in the real world.",
      "Built underwriting overlays from AI output and improved the feedback loop for model quality.",
      "Extended vehicle capture with geolocation and timestamps, then strengthened deployment and observability.",
    ],
  },
  {
    company: "Xebo.ai",
    role: "Senior Software Engineer L1",
    period: "2021 — 2025",
    overview:
      "I helped evolve a customer-experience platform from individual product features into connected services, analytics tools, and a more scalable technical foundation.",
    points: [
      "Built survey creation and customer-journey planning products from the ground up.",
      "Owned an event-driven architecture connecting five Node.js services with Python services.",
      "Delivered predictive NPS and key-driver analytics while modernising a legacy dashboard platform.",
    ],
  },
];

const capabilities = [
  ["Product interfaces", "React · Next.js · Angular · TypeScript"],
  ["Services & APIs", "Node.js · Express · REST · Microservices"],
  ["Data & events", "Kafka · PostgreSQL · MongoDB · Redis · DynamoDB"],
  ["Cloud & delivery", "AWS · Docker · GitHub Actions · Observability"],
  ["AI-augmented engineering", "Claude Code · ChatGPT · GitHub Copilot · Gemini"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("top");

  useEffect(() => {
    const sections = ["work", "experience", "capabilities", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <main id="top">
      <a className="skip-link" href="#work">Skip to selected work</a>
      <div className="noise" aria-hidden="true" />
      <header className="nav shell">
        <button className="wordmark" onClick={() => goTo("top")} aria-label="Back to top">
          AMAN<span>OJHA</span>
        </button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          {[
            ["Work", "work"],
            ["Experience", "experience"],
            ["Capabilities", "capabilities"],
          ].map(([label, id]) => (
            <button className={activeSection === id ? "active" : ""} onClick={() => goTo(id)} key={id}>
              {label}
            </button>
          ))}
        </nav>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle menu">
          <i /> <i />
        </button>
        <button className="contact-button" onClick={() => goTo("contact")}>Let&apos;s talk <span>↗</span></button>
      </header>

      <section className="hero shell" aria-labelledby="hero-heading">
        <div className="eyebrow"><span className="pulse" /> Available for the right opportunity</div>
        <h1 id="hero-heading">I build <em>dependable</em><br /><span>product <br className="mobile-break" />systems.</span></h1>
        <div className="hero-bottom">
          <p className="lede">Full-stack software engineer turning complex workflows into reliable, thoughtful experiences — from polished interfaces to cloud-backed event-driven services.</p>
          <div className="availability"><span>Noida, India</span><b>·</b><span>Open to remote, global &amp; India roles</span></div>
        </div>
        <div className="hero-actions">
          <button className="primary" onClick={() => goTo("work")}>Explore my work <span>↓</span></button>
          <a className="text-link" href="mailto:iamamanojha@gmail.com">Email me <span>↗</span></a>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="node node-one" /><div className="node node-two" /><div className="node node-three" />
          <p>PRODUCT<br />SYSTEMS<br /><span>01 — 04</span></p>
        </div>
      </section>

      <section className="proof-band">
        <div className="shell proof-grid">
          <p><strong>5+</strong><span>years shaping products<br />end to end</span></p>
          <p><strong>5</strong><span>Node services connected<br />through Kafka</span></p>
          <p><strong>∞</strong><span>curiosity for better systems<br />and simpler solutions</span></p>
        </div>
      </section>

      <section id="work" className="section shell" aria-labelledby="work-heading">
        <div className="section-intro"><p className="section-number">01 / Selected work</p><h2 id="work-heading">Complex systems.<br /><em>Clearer outcomes.</em></h2></div>
        <article className="case-study featured-case">
          <div className="case-copy"><p className="case-label">Insurance technology · 2025 — Present</p><h3>Making capture workflows work in the real world.</h3><p>I help build the product systems behind property and vehicle assessment: better capture journeys, more useful AI-assisted underwriting tools, and verifiable image data.</p><ul><li>Reframed mobile capture around per-damage questions</li><li>Turned model output into actionable bounding-box overlays</li><li>Added geolocation, timestamps, and stronger cloud observability</li></ul><span className="tag">React</span><span className="tag">Node.js</span><span className="tag">AWS</span></div>
          <div className="case-art capture-art" aria-hidden="true"><div className="phone"><div className="camera"><span /><span /></div><div className="frame one" /><div className="frame two" /><p>AI-ASSISTED<br /><b>CAPTURE</b></p></div><div className="art-caption">FIELD CAPTURE<br /><span>AUTHENTIC / TRACEABLE</span></div></div>
        </article>
        <article className="case-study secondary-case">
          <div className="case-art signal-art" aria-hidden="true"><div className="signal-line" /><div className="signal-line second" /><div className="signal-dots"><i /><i /><i /><i /><i /></div><p>EVENT<br />SIGNAL</p></div>
          <div className="case-copy"><p className="case-label">Customer experience platform · 2021 — 2025</p><h3>From survey response to an informed next move.</h3><p>I built services and analytics tools that helped teams design journeys, collect feedback, and understand the signals inside it.</p><ul><li>Built survey creation and customer journey planning from scratch</li><li>Owned the Kafka contract across Node.js and Python services</li><li>Delivered predictive NPS and key-driver analysis experiences</li></ul><span className="tag">Next.js</span><span className="tag">Kafka</span><span className="tag">PostgreSQL</span></div>
        </article>
      </section>

      <section id="experience" className="section experience-section shell" aria-labelledby="experience-heading">
        <div className="section-intro"><p className="section-number">02 / Experience</p><h2 id="experience-heading">Built with care.<br /><em>Owned with intent.</em></h2></div>
        <div className="timeline">{roles.map((role, index) => <article className="role" key={role.company}><div className="role-index">0{index + 1}</div><div><h3>{role.company}</h3><p className="role-meta">{role.role}</p><p className="role-overview">{role.overview}</p></div><time>{role.period}</time><ul>{role.points.map((point) => <li key={point}>{point}</li>)}</ul></article>)}</div>
      </section>

      <section id="capabilities" className="section capabilities-section">
        <div className="shell"><div className="section-intro"><p className="section-number">03 / Capabilities</p><h2 id="capabilities-heading">The toolkit follows<br /><em>the problem.</em></h2></div><div className="capability-list">{capabilities.map(([title, items], index) => <div className="capability" key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{items}</p></div>)}</div></div>
      </section>

      <section className="recognition shell"><p className="section-number">A little more context</p><div><p>Manager&apos;s Appreciation Award <span>· Sep 2023</span></p><p>Research publication on deep learning for Covid-19 diagnosis <span>· 2021</span></p></div></section>

      <section id="contact" className="contact shell" aria-labelledby="contact-heading"><p className="section-number">04 / Contact</p><h2 id="contact-heading">Let&apos;s build something<br /><em>that holds up.</em></h2><p>I&apos;m open to full-stack engineering opportunities across India and remotely around the world.</p><a className="email-link" href="mailto:iamamanojha@gmail.com">iamamanojha@gmail.com <span>↗</span></a><div className="contact-footer"><a href="https://www.linkedin.com/in/aman-ojha98" target="_blank" rel="noreferrer me">LinkedIn ↗</a><a href="https://github.com/AmanOjha98" target="_blank" rel="noreferrer me">GitHub ↗</a><span>© {new Date().getFullYear()} Aman Ojha</span></div></section>
    </main>
  );
}
