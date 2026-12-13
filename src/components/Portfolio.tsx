"use client";

import Image from "next/image";
import { motion, AnimatePresence, MotionConfig, type Variants } from "framer-motion";
import Lenis from "lenis";
import gsap from "gsap";
import {
  ArrowDown,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  Database,
  GitBranch,
  UsersRound,
  Mail,
  Menu,
  ServerCog,
  X,
  Cpu,
  GraduationCap,
  MapPin,
  ExternalLink,
  Moon,
  Sun,
} from "lucide-react";
import { useEffect, useState, useSyncExternalStore } from "react";
import { projects, skills, type Project } from "@/data/portfolio";

const githubUrl = "https://github.com/ASIIMIREPATIENCE";
const linkedinUrl = "https://www.linkedin.com/in/patience-asiimire-9a3b3233a/";
const emailUrl = "mailto:asiimirepatience296@gmail.com";
type Theme = "dark" | "light";

function getThemeSnapshot(): Theme {
  return window.localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
}

function getServerThemeSnapshot(): Theme {
  return "dark";
}

function subscribeToTheme(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener("portfolio-theme-change", onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener("portfolio-theme-change", onChange);
  };
}

const navItems = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Contact", "contact"],
] as const;

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
};

const repeatViewport = { once: false, amount: 0.18 };

const staggeredList = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const skillsHeadingReveal = {
  hidden: { opacity: 0, x: -48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

const experienceHeadingReveal = {
  hidden: { opacity: 0, x: 48 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const } },
};

const projectsHeadingReveal = {
  hidden: { opacity: 0, y: 48, scale: 0.9 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const approachHeadingReveal = {
  hidden: { opacity: 0, y: 24, rotateX: -16 },
  visible: { opacity: 1, y: 0, rotateX: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] as const } },
};

const skillTabReveal = {
  hidden: { opacity: 0, y: -28, scale: 0.88 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { type: "spring" as const, stiffness: 190, damping: 16 } },
};

const skillChipReveal = {
  hidden: { opacity: 0, scale: 0.62, rotate: -8, y: 12 },
  visible: { opacity: 1, scale: 1, rotate: 0, y: 0, transition: { type: "spring" as const, stiffness: 260, damping: 14 } },
};

const timelineColumnReveal = {
  hidden: { opacity: 0, y: 28, scale: 0.96 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, staggerChildren: 0.16, delayChildren: 0.08 } },
};

const experienceItemReveal = {
  hidden: { opacity: 0, x: -64, y: 10 },
  visible: { opacity: 1, x: 0, y: 0, transition: { type: "spring" as const, stiffness: 120, damping: 15 } },
};

const educationItemReveal = {
  hidden: { opacity: 0, x: 64, y: 10 },
  visible: { opacity: 1, x: 0, y: 0, transition: { type: "spring" as const, stiffness: 120, damping: 15 } },
};

const projectGridReveal = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.14, delayChildren: 0.08 } },
};

const projectReveal = {
  hidden: { opacity: 0, y: 72, scale: 0.84, rotateX: 12 },
  visible: { opacity: 1, y: 0, scale: 1, rotateX: 0, transition: { type: "spring" as const, stiffness: 90, damping: 16 } },
};

const approachGridReveal = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.13, delayChildren: 0.08 } },
};

const approachReveal = {
  hidden: { opacity: 0, y: 36, scale: 0.72, rotate: -5 },
  visible: { opacity: 1, y: 0, scale: 1, rotate: 0, transition: { type: "spring" as const, stiffness: 170, damping: 15 } },
};

function SectionHeading({
  eyebrow,
  title,
  index,
  animation,
}: {
  eyebrow: string;
  title: string;
  index: string;
  animation?: Variants;
}) {
  const headingMotion = animation
    ? { initial: "hidden", whileInView: "visible", viewport: repeatViewport, variants: animation }
    : reveal;

  return (
    <motion.div {...headingMotion} className="section-heading">
      <div className="section-kicker">
        <span>{index}</span>
        <span>{eyebrow}</span>
      </div>
      <h2>{title}</h2>
    </motion.div>
  );
}

export default function Portfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedSkill, setSelectedSkill] = useState("Languages & Web");
  const theme = useSyncExternalStore(
    subscribeToTheme,
    getThemeSnapshot,
    getServerThemeSnapshot,
  );

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedMotion) {
      const lenis = new Lenis({ duration: 1.1, smoothWheel: true });
      let frame = 0;
      const raf = (time: number) => {
        lenis.raf(time);
        frame = requestAnimationFrame(raf);
      };
      frame = requestAnimationFrame(raf);

      gsap.fromTo(
        ".hero-visual",
        { opacity: 0, scale: 0.92, rotate: -3 },
        { opacity: 1, scale: 1, rotate: 0, duration: 1.2, delay: 0.25, ease: "power3.out" },
      );

      return () => {
        cancelAnimationFrame(frame);
        lenis.destroy();
      };
    }
  }, []);

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -55%", threshold: [0.05, 0.25, 0.5] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedProject(null);
    };
    document.addEventListener("keydown", handleEscape);
    document.body.classList.add("modal-open");
    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.classList.remove("modal-open");
    };
  }, [selectedProject]);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem("portfolio-theme", nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.dispatchEvent(new Event("portfolio-theme-change"));
  };

  return (
    <MotionConfig reducedMotion="user">
      <header className="site-header">
        <nav className="nav-shell" aria-label="Primary navigation">
          <button className="brand" onClick={() => scrollTo("home")} aria-label="Go to home">
            <span>PA</span>
          </button>

          <div className="nav-links desktop-nav">
            {navItems.map(([label, id], index) => (
              <motion.button
                key={id}
                className={activeSection === id ? "active" : ""}
                onClick={() => scrollTo(id)}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.05 }}
              >
                {label}
              </motion.button>
            ))}
          </div>

          <a className="nav-contact" href={emailUrl}>
            Let&apos;s talk <ArrowUpRight size={15} />
          </a>

          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            className="menu-button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </nav>

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-navigation"
              className="mobile-nav"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
            >
              {navItems.map(([label, id], index) => (
                <motion.button
                  key={id}
                  onClick={() => scrollTo(id)}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.25, delay: index * 0.055 }}
                >
                  <span>0{index + 1}</span>
                  {label}
                </motion.button>
              ))}
              <a href={emailUrl}>Email Patience <ArrowUpRight size={16} /></a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section id="home" className="hero section-shell">
          <div className="hero-grid">
            <motion.div
              className="hero-copy"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="status-label">
                <span />
                Software Developer
              </div>
              <p className="hero-overline">Hello, I&apos;m Patience.</p>
              <h1>
                I build <span>digital experiences.</span>
              </h1>
              <p className="hero-description">
                Software Developer building across frontend and backend systems, databases,
                APIs, deployment, and practical IoT solutions.
              </p>
              <div className="hero-actions">
                <button className="primary-button" onClick={() => scrollTo("projects")}>
                  Explore My Work <ArrowDown size={17} />
                </button>
                <a className="secondary-button" href={emailUrl}>
                  Get In Touch <ArrowUpRight size={17} />
                </a>
              </div>
              <div className="hero-meta">
                <a href={githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <GitBranch size={19} />
                </a>
                <a href={linkedinUrl} target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <UsersRound size={19} />
                </a>
                <span><MapPin size={16} /> Kampala, Uganda</span>
              </div>
            </motion.div>

            <div className="hero-visual" aria-label="Portrait of Patience Asiimire">
              <div className="portrait-frame">
                <Image
                  src="/images/pat..jpg"
                  alt="Patience Asiimire"
                  fill
                  priority
                  sizes="(max-width: 760px) 78vw, 40vw"
                  className="portrait-image"
                />
              </div>
              <div className="orbit orbit-one" />
              <div className="orbit orbit-two" />
              <div className="hero-code-card">
                <span>currently</span>
                <strong>building &amp; learning</strong>
              </div>
              <div className="hero-index">01 / 06</div>
            </div>
          </div>
        </section>

        <section id="about" className="section-shell section-space">
          <SectionHeading index="01" eyebrow="About" title="A developer with a builder&apos;s mindset." />
          <motion.div {...reveal} className="about-grid">
            <div className="about-statement">
              <p>
                I&apos;m interested in understanding a problem, choosing the right technology,
                and turning an idea into something useful and functional.
              </p>
            </div>
            <div className="about-copy">
              <p>
                My work and learning journey span frontend and backend development, databases,
                application architecture, APIs, and embedded systems. I enjoy working across
                the different layers of software to build practical digital platforms.
              </p>
              <p>
                From web applications and e-commerce systems to IoT prototypes, I&apos;m motivated
                by technology that can address real needs in everyday life.
              </p>
              <p>
                I have hands-on exposure to NestJS and Prisma, have worked with Docker, and
                deploy projects with Vercel and Render. My security and architecture experience
                includes selected areas such as JWT and session management, rather than every
                technology in my broader toolkit.
              </p>
              <div className="location-line">
                <MapPin size={17} />
                <span>Based in Kampala, Uganda</span>
              </div>
            </div>
          </motion.div>
        </section>

        <section id="skills" className="section-shell section-space">
          <SectionHeading
            index="02"
            eyebrow="Capabilities"
            title="Tools across the stack."
            animation={skillsHeadingReveal}
          />
          <div className="skills-explorer">
            <motion.div
              className="skill-tabs"
              role="tablist"
              aria-label="Skill categories"
              variants={staggeredList}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.4 }}
            >
              {skills.map((group, index) => (
                <motion.button
                  key={group.title}
                  role="tab"
                  aria-selected={selectedSkill === group.title}
                  className={selectedSkill === group.title ? "active" : ""}
                  onClick={() => setSelectedSkill(group.title)}
                  variants={skillTabReveal}
                >
                  <span>0{index + 1}</span>
                  {group.shortLabel}
                  {selectedSkill === group.title && (
                    <motion.span
                      layoutId="active-skill-tab"
                      className="skill-tab-highlight"
                      aria-hidden="true"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </motion.button>
              ))}
            </motion.div>
            <AnimatePresence mode="wait">
              {skills
                .filter((group) => group.title === selectedSkill)
                .map((group) => (
                  <motion.article
                    key={group.title}
                    className="skill-panel"
                    initial={{ opacity: 0, y: 28, scale: 0.94 }}
                    exit={{ opacity: 0, y: -18, scale: 0.96 }}
                    transition={{ type: "spring", stiffness: 160, damping: 18 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: false, amount: 0.35 }}
                  >
                    <div>
                      <span className="skill-panel-label">{group.note}</span>
                      <h3>{group.title}</h3>
                    </div>
                    <motion.div
                      className="skill-items"
                      variants={staggeredList}
                      initial="hidden"
                      whileInView="visible"
                      viewport={{ once: false, amount: 0.6 }}
                    >
                      {group.items.map((item) => (
                        <motion.span key={item} variants={skillChipReveal}>{item}</motion.span>
                      ))}
                    </motion.div>
                  </motion.article>
                ))}
            </AnimatePresence>
          </div>
        </section>

        <section id="experience" className="section-shell section-space">
          <SectionHeading
            index="03"
            eyebrow="Journey"
            title="Learning in practice."
            animation={experienceHeadingReveal}
          />
          <div className="timeline-grid">
            <motion.div
              className="timeline-column"
              variants={timelineColumnReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
            >
              <div className="timeline-label"><BriefcaseBusiness size={18} /> Experience & training</div>
              <motion.article variants={experienceItemReveal} className="timeline-item">
                <div className="timeline-date">2026 — Present</div>
                <h3>Software Engineering Apprentice</h3>
                <p>Refactory Academy</p>
              </motion.article>
              <motion.article variants={experienceItemReveal} className="timeline-item">
                <div className="timeline-date">2025</div>
                <h3>ICT Industrial Training</h3>
                <p>New Vision</p>
              </motion.article>
            </motion.div>

            <motion.div
              className="timeline-column"
              variants={timelineColumnReveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false, amount: 0.15 }}
            >
              <div className="timeline-label"><GraduationCap size={18} /> Education</div>
              <motion.article variants={educationItemReveal} className="timeline-item">
                <div className="timeline-date">2026</div>
                <h3>Certificate in Software Engineering</h3>
                <p>Refactory Academy</p>
              </motion.article>
              <motion.article variants={educationItemReveal} className="timeline-item">
                <div className="timeline-date">Completed 2025</div>
                <h3>Diploma in Information Technology for Business</h3>
                <p>Uganda Institute of Information and Communications Technology</p>
              </motion.article>
              <motion.article variants={educationItemReveal} className="timeline-item compact">
                <div className="timeline-date">2022</div>
                <h3>Uganda Advanced Certificate of Education</h3>
                <p>Kibingo Girls Secondary School</p>
              </motion.article>
              <motion.article variants={educationItemReveal} className="timeline-item compact">
                <div className="timeline-date">2019</div>
                <h3>Uganda Certificate of Education</h3>
                <p>Bishop Ogez High School</p>
              </motion.article>
            </motion.div>
          </div>
        </section>

        <section id="projects" className="section-shell section-space">
          <SectionHeading
            index="04"
            eyebrow="Selected work"
            title="Ideas turned into software."
            animation={projectsHeadingReveal}
          />
          <motion.div
            className="projects-grid"
            variants={projectGridReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.12 }}
          >
            {projects.map((project) => (
              <motion.article
                variants={projectReveal}
                whileHover={{ y: -8, scale: 1.02, rotateZ: -0.5 }}
                className={`project-card ${project.featured ? "featured" : ""} ${project.accent}`}
                key={project.name}
              >
                <button
                  className="project-open"
                  onClick={() => setSelectedProject(project)}
                  aria-label={`View details for ${project.name}`}
                >
                  <div className="project-art" aria-hidden="true">
                    <div className="project-art-grid" />
                    <div className="project-window">
                      <span />
                      <span />
                      <span />
                      <div className="project-signal">
                        <i />
                        <i />
                        <i />
                        <i />
                      </div>
                    </div>
                    <div className="project-category">{project.category}</div>
                  </div>
                  <div className="project-info">
                    <div className="project-topline">
                      <span>{project.status}</span>
                      <ArrowUpRight size={18} />
                    </div>
                    <h3>{project.name}</h3>
                    <p>{project.description}</p>
                    <div className="tag-list">
                      {project.technologies.slice(0, 3).map((technology, tagIndex) => (
                        <motion.span
                          key={technology}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.3, delay: 0.25 + tagIndex * 0.07 }}
                        >
                          {technology}
                        </motion.span>
                      ))}
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </motion.div>
        </section>

        <section className="section-shell section-space development-section">
          <SectionHeading
            index="05"
            eyebrow="What I do"
            title="Different areas. One problem-solving approach."
            animation={approachHeadingReveal}
          />
          <motion.div
            className="approach-grid"
            variants={approachGridReveal}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: false, amount: 0.12 }}
          >
            {[
              [Code2, "Frontend Development", "Building clear, responsive interfaces for practical digital experiences."],
              [ServerCog, "Backend & APIs", "Working with Node.js, NestJS, REST APIs and application services."],
              [Database, "Database-driven Apps", "Working with structured data and application data needs."],
              [Cpu, "IoT & Embedded", "Connecting sensors and hardware with software-based solutions."],
              [BriefcaseBusiness, "Deployment", "Deploying projects with Vercel and Render, with Docker for containerization."],
              [GitBranch, "Architecture & Security", "Exploring secure sessions, JWT, authentication concepts and maintainable application structure."],
            ].map(([Icon, title, copy]) => {
              const IconComponent = Icon as typeof Code2;
              return (
                <motion.article
                  variants={approachReveal}
                  whileHover={{ y: -8, rotateZ: 1.5 }}
                  key={title as string}
                >
                  <IconComponent size={24} />
                  <h3>{title as string}</h3>
                  <p>{copy as string}</p>
                </motion.article>
              );
            })}
          </motion.div>
        </section>

        <section id="contact" className="contact-section section-space">
          <div className="section-shell">
            <motion.div {...reveal} className="contact-inner">
              <div className="section-kicker"><span>06</span><span>Contact</span></div>
              <h2>Let&apos;s build something meaningful.</h2>
              <p>
                Open to professional connections, opportunities, and thoughtful conversations
                about software and practical solutions.
              </p>
              <a className="contact-email" href={emailUrl}>
                <Mail size={20} />
                asiimirepatience296@gmail.com
                <ArrowUpRight size={20} />
              </a>
            </motion.div>
          </div>
        </section>
      </main>

      <footer>
        <div className="section-shell footer-inner">
          <div>
            <strong>Patience Asiimire</strong>
            <span>Software Developer</span>
            <span>Kampala, Uganda</span>
          </div>
          <div className="footer-links">
            <a href={githubUrl} target="_blank" rel="noreferrer"><GitBranch size={17} /> GitHub</a>
            <a href={linkedinUrl} target="_blank" rel="noreferrer"><UsersRound size={17} /> LinkedIn</a>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Patience Asiimire</span>
            <button onClick={() => scrollTo("home")}>Back to top <ArrowUpRight size={14} /></button>
          </div>
        </div>
      </footer>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onMouseDown={(event) => {
              if (event.target === event.currentTarget) setSelectedProject(null);
            }}
          >
            <motion.div
              className="project-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="project-modal-title"
              initial={{ opacity: 0, y: 30, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.98 }}
              transition={{ duration: 0.25 }}
            >
              <button className="modal-close" onClick={() => setSelectedProject(null)} aria-label="Close project details">
                <X size={20} />
              </button>
              <div className="modal-status">{selectedProject.status}</div>
              <div className="modal-category">{selectedProject.category}</div>
              <h2 id="project-modal-title">{selectedProject.name}</h2>
              <p>{selectedProject.detail}</p>
              <div className="tag-list modal-tags">
                {selectedProject.technologies.map((technology, index) => (
                  <motion.span
                    key={technology}
                    initial={{ opacity: 0, scale: 0.82 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.25, delay: index * 0.05 }}
                  >
                    {technology}
                  </motion.span>
                ))}
              </div>
              {(selectedProject.liveUrl || selectedProject.githubUrl) ? (
                <div className="modal-project-links">
                  {selectedProject.liveUrl && (
                    <a href={selectedProject.liveUrl} target="_blank" rel="noreferrer">
                      <ExternalLink size={15} /> Live demo
                    </a>
                  )}
                  {selectedProject.githubUrl && (
                    <a href={selectedProject.githubUrl} target="_blank" rel="noreferrer">
                      <GitBranch size={15} /> GitHub
                    </a>
                  )}
                </div>
              ) : (
                <div className="project-links-status">
                  <ExternalLink size={15} />
                  Live demo and repository details not yet confirmed
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
