/*
 * Systems in Progress style note:
 * This page presents Mark Hernan B. Nuñez as an IT student building toward useful
 * systems. Content is resume-grounded, honest about early-career experience, and
 * arranged like a living technical record rather than an invented studio site.
 */
import { useEffect, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpenCheck,
  BriefcaseBusiness,
  Check,
  Code2,
  Disc3,
  GraduationCap,
  Mail,
  Menu,
  Move3d,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import { initPortfolioMotion } from "@/lib/portfolio-motion";

const practiceLog = [
  {
    number: "01",
    type: "Learning track / 2025",
    title: "Cybersecurity foundations",
    description:
      "Building a practical understanding of cybersecurity, communication, and data security through Cisco and academic training.",
    image: "/manus-storage/project-lens-v2_3285096e.png",
    tag: "Cisco Networking Academy",
    artifact: "Module notes / security basics",
    icon: ShieldCheck,
  },
  {
    number: "02",
    type: "Work experience / 2025–2026",
    title: "Operations that stay organized",
    description:
      "During my HR internship, I handled applicant data, records, front desk support, inventory, and documentation with accuracy and professionalism.",
    image: "/manus-storage/project-atlas-v2_40c77d41.png",
    tag: "HR internship",
    artifact: "Workflow record / data care",
    icon: BriefcaseBusiness,
  },
  {
    number: "03",
    type: "Academic practice / 2022–2026",
    title: "Programming, one system at a time",
    description:
      "Developing programming concepts, problem-solving habits, and the confidence to learn unfamiliar technical tools quickly.",
    image: "/manus-storage/project-pulse-v2_19b59264.png",
    tag: "BS Information Technology",
    artifact: "Practice trace / logic systems",
    icon: Code2,
  },
];

const capabilities = [
  "Programming fundamentals",
  "Computer systems support",
  "Data and documentation",
  "Cybersecurity awareness",
];

const training = [
  ["2026", "Online Communication & Data Security"],
  ["2026", "Work Productivity Tools / Professionalism"],
  ["2026", "Impactful Writing / Self-Presentation"],
  ["2025", "Introduction to Cybersecurity"],
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => initPortfolioMotion(), []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <div className="ambient-noise" aria-hidden="true" />
      <div className="cursor-orb" aria-hidden="true" />

      <header className="site-header">
        <a
          className="brand-lockup"
          href="#home"
          aria-label="Go to Mark Hernan Nuñez portfolio home"
        >
          <span className="orbit-symbol" aria-hidden="true">
            <span className="orbit-square" />
            <span className="orbit-ring" />
            <span className="orbit-disc" />
          </span>
          <span className="brand-name">Mark Hernan Nuñez</span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(open => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <nav
          className={`main-nav ${menuOpen ? "is-open" : ""}`}
          aria-label="Primary navigation"
        >
          <a href="#work" onClick={closeMenu}>
            Practice <span>01</span>
          </a>
          <a href="#about" onClick={closeMenu}>
            Profile <span>02</span>
          </a>
          <a href="#contact" onClick={closeMenu}>
            Contact <span>03</span>
          </a>
        </nav>

        <a className="header-availability" href="#contact">
          <span className="availability-dot" /> Open to IT opportunities
        </a>
      </header>

      <aside className="progress-rail" aria-label="Page sections">
        <span className="rail-kicker">System spine</span>
        <div className="rail-track">
          <div className="rail-line">
            <span className="rail-fill" />
          </div>
          <div className="rail-labels">
            <a className="rail-label is-active" href="#home">
              <span>00</span> Start
            </a>
            <a className="rail-label" href="#work">
              <span>01</span> Practice
            </a>
            <a className="rail-label" href="#about">
              <span>02</span> Profile
            </a>
            <a className="rail-label" href="#contact">
              <span>03</span> Contact
            </a>
          </div>
        </div>
      </aside>

      <main>
        <section id="home" className="hero section-shell" data-section="home">
          <div className="hero-copy" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" /> BS Information Technology /
              2022–2026
            </p>
            <h1 className="hero-title">
              <span>Building</span>
              <span className="hero-title-offset">useful</span>
              <span className="hero-title-accent">systems.</span>
            </h1>
            <p className="hero-intro">
              I&apos;m Mark Hernan B. Nuñez, an IT student from Calamba City
              developing practical skills in programming, systems support,
              cybersecurity, and operations.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore my practice <ArrowUpRight size={17} />
              </a>
              <a className="text-link" href="#about">
                Read my profile <ArrowDown size={15} />
              </a>
            </div>
          </div>

          <div className="hero-visual" data-tilt data-reveal data-delay="2">
            <img
              className="hero-art"
              src="/manus-storage/editorial-orbit-hero_67dc8a00.png"
              alt="Abstract 3D orbit system representing connected IT skills"
            />
            <div className="visual-index">MHN / 01—26</div>
            <div className="visual-caption">
              <span>Scroll to map the system</span>
              <Move3d size={15} />
            </div>
            <div className="floating-chip chip-one">IT systems</div>
            <div className="floating-chip chip-two">Cybersecurity</div>
            <div className="floating-chip chip-three">Problem solving</div>
          </div>

          <div className="hero-footnote">
            <span>Calamba City, Laguna</span>
            <span className="footnote-rule" />
            <span>Ready to keep learning</span>
          </div>
        </section>

        <section className="marquee-band" aria-label="Skills signal tape">
          <div className="marquee-track">
            <span>Programming fundamentals</span>
            <Disc3 size={20} />
            <span>Computer systems</span>
            <Disc3 size={20} />
            <span>Data security</span>
            <Disc3 size={20} />
            <span>Professional communication</span>
            <Disc3 size={20} />
            <span>Programming fundamentals</span>
            <Disc3 size={20} />
            <span>Computer systems</span>
            <Disc3 size={20} />
          </div>
        </section>

        <section
          id="work"
          className="work-section section-shell"
          data-section="work"
        >
          <span className="section-marker" aria-hidden="true">
            <b>01</b> Practice log
          </span>
          <div className="section-heading" data-reveal>
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" /> 01 / Practice log
              </p>
              <h2>
                Learning by
                <br />
                <em>doing.</em>
              </h2>
            </div>
            <div className="section-heading-meta">
              <p className="section-note">
                A short log of the skills, training, and work habits I&apos;m
                building through school and workplace experience.
              </p>
              <div className="record-stamp" aria-label="Practice log metadata">
                <span className="record-stamp-mark">LOG</span>
                <span>
                  <b>03 directions</b>
                  <small>2022—26 / in progress</small>
                </span>
              </div>
            </div>
          </div>

          <div className="project-list">
            {practiceLog.map((entry, index) => {
              const Icon = entry.icon;
              return (
                <article
                  className={`project-card project-card-${index + 1}`}
                  data-tilt
                  data-reveal
                  data-delay={index + 1}
                  key={entry.number}
                >
                  <div className="project-image-wrap">
                    <img
                      className="project-image"
                      src={entry.image}
                      alt=""
                      loading="eager"
                    />
                      <span className="project-number">{entry.number}</span>
                      <div className="evidence-overlay" aria-hidden="true">
                        <span>{entry.number} / evidence layer</span>
                        <i />
                        <b>{entry.artifact}</b>
                      </div>
                    <span className="project-view">
                      <Icon size={18} />
                    </span>
                  </div>
                  <div className="project-info">
                    <div>
                      <p className="project-type">{entry.type}</p>
                      <h3>{entry.title}</h3>
                    </div>
                    <div className="project-meta">
                      <p>{entry.description}</p>
                      <span className="project-tag">{entry.tag}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="work-footer" data-reveal>
            <span>Next: real projects and case studies</span>
            <div className="work-footer-line" />
            <span>03 / 03</span>
          </div>
        </section>

        <section
          id="about"
          className="about-section section-shell"
          data-section="about"
        >
          <span className="section-marker section-marker-dark" aria-hidden="true">
            <b>02</b> Profile
          </span>
          <div className="about-intro" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" /> 02 / Profile
            </p>
            <h2>
              I care about
              <br />
              <span>the details</span>
              <br />
              that keep things moving.
            </h2>
          </div>
          <div className="about-content">
            <div className="about-quote" data-reveal data-delay="1">
              <Sparkles size={22} />
              <p>
                “I want to grow into the kind of IT professional people can rely
                on when the system needs patience, clarity, and care.”
              </p>
              <span>— Mark Hernan B. Nuñez</span>
            </div>
            <div className="about-copy" data-reveal data-delay="2">
              <p>
                I am currently completing a Bachelor of Science in Information
                Technology at City College of Calamba. My foundation is built
                around programming concepts, computer systems, cybersecurity
                awareness, and the ability to learn new tools quickly.
              </p>
              <p>
                My HR internship at Romac Services &amp; Trading Corporation
                taught me that technology is also about people and process:
                accurate records, clear communication, organized information,
                and professional follow-through.
              </p>
              <a className="text-link" href="#contact">
                Start a conversation <ArrowUpRight size={15} />
              </a>
            </div>
          </div>

          <div className="capabilities-wrap" data-reveal>
            <div className="capabilities-label">
              <Code2 size={16} />
              <span>Current toolkit</span>
            </div>
            <div className="capabilities-list">
              {capabilities.map((capability, index) => (
                <div className="capability" key={capability}>
                  <span>0{index + 1}</span>
                  <strong>{capability}</strong>
                  <Check size={16} />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="process-section section-shell">
          <span className="section-marker section-marker-paper" aria-hidden="true">
            <b>02.5</b> Training record
          </span>
          <div className="section-heading process-heading" data-reveal>
            <div>
              <p className="eyebrow">
                <span className="eyebrow-line" /> Training record
              </p>
              <h2>
                Keep
                <br />
                <em>curious.</em>
              </h2>
            </div>
            <p className="section-note">
              Small certificates, repeated practice, and the habit of staying
              open to better ways of working.
            </p>
          </div>
          <div className="process-list">
            <div className="process-item" data-reveal>
              <span className="process-number">2026</span>
              <h3>Professional readiness</h3>
              <p>
                Online communication, data security, productivity tools,
                professionalism, writing, and self-presentation.
              </p>
              <span className="process-symbol">
                <BookOpenCheck size={24} />
              </span>
            </div>
            <div className="process-item" data-reveal data-delay="1">
              <span className="process-number">2025</span>
              <h3>Security mindset</h3>
              <p>
                Introduction to Cybersecurity through Cisco Networking Academy,
                plus continued attention to responsible data handling.
              </p>
              <span className="process-symbol">
                <ShieldCheck size={24} />
              </span>
            </div>
            <div className="process-item" data-reveal data-delay="2">
              <span className="process-number">2022—26</span>
              <h3>Community and practice</h3>
              <p>
                BS Information Technology student and Department of Computing
                and Informatics member at City College of Calamba.
              </p>
              <span className="process-symbol">
                <GraduationCap size={24} />
              </span>
            </div>
          </div>
          <div className="training-strip" data-reveal>
            {training.map(([year, title]) => (
              <span key={`${year}-${title}`}>
                <b>{year}</b>
                {title}
              </span>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="contact-section section-shell"
          data-section="contact"
        >
          <span className="section-marker section-marker-dark" aria-hidden="true">
            <b>03</b> Next step
          </span>
          <div className="contact-orbit" aria-hidden="true">
            <Disc3 size={180} strokeWidth={0.7} />
          </div>
          <div className="contact-content" data-reveal>
            <p className="eyebrow">
              <span className="eyebrow-line" /> 03 / Next step
            </p>
            <h2>
              Let&apos;s build
              <br />
              <em>what&apos;s next.</em>
            </h2>
            <p className="contact-intro">
              I&apos;m open to entry-level IT opportunities, internships, and
              conversations that help me grow through real work.
            </p>
            <a
              className="button button-primary button-large"
              href="mailto:nunezmarkhernan@gmail.com"
            >
              Email Mark <Send size={17} />
            </a>
            <p className="contact-email">nunezmarkhernan@gmail.com</p>
          </div>
          <div className="contact-side-note">
            <span>Calamba City, Laguna</span>
            <span>Available for the next chapter</span>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <span className="orbit-symbol" aria-hidden="true">
            <span className="orbit-square" />
            <span className="orbit-ring" />
            <span className="orbit-disc" />
          </span>
          <span>Mark Hernan Nuñez</span>
        </div>
        <p>Information Technology / systems in progress.</p>
        <div className="footer-links" aria-label="Footer navigation">
          <a href="#work" aria-label="Jump to practice log">
            <Code2 size={17} />
          </a>
          <a href="#about" aria-label="Jump to profile">
            <Move3d size={17} />
          </a>
          <a href="mailto:nunezmarkhernan@gmail.com" aria-label="Email Mark">
            <Mail size={17} />
          </a>
        </div>
      </footer>
    </div>
  );
}
