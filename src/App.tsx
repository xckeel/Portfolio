import { useEffect, useRef, useState, type FormEvent } from "react";
import profileImage from "../assets/images/profile.png";
import brandImage from "../assets/images/projects/brand-identity.svg";
import mobileImage from "../assets/images/projects/mobile-app-redesign.svg";
import socialImage from "../assets/images/projects/social-campaign.svg";
import videoImage from "../assets/images/projects/promotional-video.svg";
import packagingImage from "../assets/images/projects/packaging-design.svg";
import dashboardImage from "../assets/images/projects/dashboard-interface.svg";

type Category = "branding" | "uiux" | "graphic" | "video";

type Project = {
  category: Category;
  categoryName: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
  year: string;
};

const projects: Project[] = [
  {
    category: "branding",
    categoryName: "Brand Identity",
    title: "Brand Identity Design",
    description: "Complete visual identity system including logo, color palette, typography and brand guidelines.",
    image: brandImage,
    imageAlt: "Warm cream and burnt-orange brand identity stationery for Forma Studio",
    tags: ["Illustrator", "Photoshop", "Branding"],
    year: "2025",
  },
  {
    category: "uiux",
    categoryName: "UI/UX Design",
    title: "Mobile App Redesign",
    description: "User-centered redesign focusing on improved navigation, accessibility, and visual consistency.",
    image: mobileImage,
    imageAlt: "Mobile travel app redesign with a destination photograph, booking details, and a clear call to action",
    tags: ["Figma", "Prototyping", "Research"],
    year: "2025",
  },
  {
    category: "graphic",
    categoryName: "Graphic Design",
    title: "Social Media Campaign",
    description: "A series of eye-catching social media visuals designed for maximum engagement and brand recall.",
    image: socialImage,
    imageAlt: "Colorful social media campaign artwork with a bold editorial portrait and promotional typography",
    tags: ["Canva", "Photoshop", "Social"],
    year: "2024",
  },
  {
    category: "video",
    categoryName: "Video Editing",
    title: "Promotional Video",
    description: "Dynamic promotional video with motion graphics, transitions, and professional color grading.",
    image: videoImage,
    imageAlt: "Cinematic promotional video frame featuring a dramatic twilight mountain landscape and a play symbol",
    tags: ["Premiere Pro", "After Effects", "Motion"],
    year: "2024",
  },
  {
    category: "branding",
    categoryName: "Brand Design",
    title: "Packaging Design",
    description: "Premium product packaging with a modern aesthetic that enhances shelf appeal and brand recognition.",
    image: packagingImage,
    imageAlt: "Minimal botanical skincare packaging with sage-green labels on a bottle and product box",
    tags: ["Illustrator", "Packaging", "Print"],
    year: "2023",
  },
  {
    category: "uiux",
    categoryName: "UI/UX Design",
    title: "Dashboard Interface",
    description: "Clean analytics dashboard with intuitive data visualization and dark/light mode theming.",
    image: dashboardImage,
    imageAlt: "Dark analytics dashboard UI showing revenue figures, a monthly chart, and an activity feed",
    tags: ["Figma", "UI Design", "Dashboard"],
    year: "2023",
  },
];

const filters: { value: "all" | Category; label: string }[] = [
  { value: "all", label: "All" },
  { value: "branding", label: "Branding" },
  { value: "uiux", label: "UI/UX" },
  { value: "graphic", label: "Graphic" },
  { value: "video", label: "Video" },
];

const navItems = [
  { href: "#about", label: "About", id: "about" },
  { href: "#work", label: "Work", id: "work" },
  { href: "#capabilities", label: "Capabilities", id: "capabilities" },
  { href: "#contact", label: "Contact", id: "contact" },
];

const capabilities = [
  {
    title: "UI/UX Design",
    description: "User-centered interfaces for web and mobile: flows, wireframes, prototypes and design systems built on research rather than guesswork.",
    tools: ["Figma", "Prototyping", "User research"],
  },
  {
    title: "Graphic Design",
    description: "Editorial layouts, campaign visuals and print-ready artwork with a strong typographic backbone and an eye for composition.",
    tools: ["Photoshop", "Illustrator", "Canva"],
  },
  {
    title: "Brand Design & Management",
    description: "Identity systems from strategy to rollout: logo, palette, type, guidelines and the discipline to keep them consistent across every touchpoint.",
    tools: ["Brand strategy", "Identity systems", "Guidelines"],
  },
  {
    title: "Video Editing & Motion",
    description: "Narrative editing, color grading and motion graphics that give a story rhythm, clarity and a finished polish.",
    tools: ["Premiere Pro", "After Effects", "CapCut"],
  },
  {
    title: "AI-Powered Creative",
    description: "Generative tools used with judgment: to widen exploration and speed production without outsourcing taste or decision-making.",
    tools: ["Midjourney", "ChatGPT", "Claude", "OpenArt.ai"],
  },
];

const toolkit = [
  { label: "Design", tools: ["Figma", "Adobe Photoshop", "Illustrator", "Canva"] },
  { label: "Motion", tools: ["After Effects", "Premiere Pro", "CapCut"] },
  { label: "AI & emerging", tools: ["Midjourney", "ChatGPT", "Claude", "OpenArt.ai", "Antigravity"] },
];

const processSteps = [
  { index: "01", title: "Discover", description: "Brief, research and an honest audit of what exists." },
  { index: "02", title: "Define", description: "Direction, structure and a clear scope of work." },
  { index: "03", title: "Design", description: "Concepts, systems and deliberate iteration." },
  { index: "04", title: "Deliver", description: "Files, guidelines and a clean handoff." },
];

const formatLocalTime = () =>
  new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
    timeZone: "Asia/Manila",
  }).format(new Date());

function Icon({ name, bold = false, className = "" }: { name: string; bold?: boolean; className?: string }) {
  return <i className={`ph${bold ? "-bold" : ""} ${name} ${className}`.trim()} aria-hidden="true" />;
}

function LocalTime() {
  const [time, setTime] = useState(formatLocalTime);
  useEffect(() => {
    const interval = window.setInterval(() => setTime(formatLocalTime()), 1000);
    return () => window.clearInterval(interval);
  }, []);
  return <>{time}</>;
}

function ProjectModal({ project, onClose, onSelect }: {
  project: Project | null;
  onClose: () => void;
  onSelect: (project: Project) => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
  }, [project]);

  const collection = project ? projects.filter((item) => item.category === project.category) : [];
  const collectionName = project
    ? ({
      branding: "Brand Identity & Packaging",
      uiux: "UI/UX Design",
      graphic: "Graphic Design",
      video: "Video Editing",
    }[project.category])
    : "";

  return (
    <dialog
      className="project-modal"
      ref={dialogRef}
      aria-labelledby="projectModalTitle"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
    >
      {project && (
        <div className="project-modal-shell">
          <header className="project-modal-header">
            <div>
              <p className="project-modal-eyebrow">{project.categoryName} / {project.year}</p>
              <h2 className="project-modal-title" id="projectModalTitle">{project.title}</h2>
            </div>
            <button className="project-modal-close" type="button" aria-label="Close project details" onClick={onClose}>
              <Icon name="ph-x" />
            </button>
          </header>
          <div className="project-modal-content">
            <div className="project-modal-feature">
              <div className="project-modal-image-wrap">
                <img className="project-modal-image" src={project.image} alt={project.imageAlt} />
              </div>
              <div className="project-modal-description">
                <p>{project.description}</p>
                <div className="project-modal-tags" aria-label="Project tools and skills">
                  {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                </div>
              </div>
            </div>
            <aside className="project-modal-related" aria-labelledby="projectModalListTitle">
              <p className="project-modal-list-label">The collection</p>
              <h3 id="projectModalListTitle">{collectionName}</h3>
              <div className="project-modal-list" aria-label={`Projects in ${collectionName}`}>
                {collection.map((item) => (
                  <button
                    className="project-modal-item"
                    key={item.title}
                    type="button"
                    aria-pressed={item === project}
                    aria-label={`View ${item.title}`}
                    onClick={() => onSelect(item)}
                  >
                    <img src={item.image} alt="" loading="lazy" decoding="async" />
                    <span className="project-modal-item-copy">
                      <span className="project-modal-item-title">{item.title}</span>
                      <span className="project-modal-item-category">{item.categoryName}</span>
                    </span>
                    <Icon name="ph-arrow-up-right" />
                  </button>
                ))}
              </div>
              <p className="project-modal-hint">Choose a project to view its details.</p>
            </aside>
          </div>
        </div>
      )}
    </dialog>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState<"all" | Category>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [emailOpened, setEmailOpened] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("");
  const navRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const brandRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      const marker = window.innerHeight * 0.3;
      let current = "";
      document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= marker && rect.bottom > marker) current = section.id;
      });
      setActiveSection(current);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      elements.forEach((element) => element.classList.add("is-revealed"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -60px 0px", threshold: 0.08 });
    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen || selectedProject ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen, selectedProject]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const nav = navRef.current;
    nav?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
        toggleRef.current?.focus({ preventScroll: true });
        return;
      }
      if (event.key !== "Tab" || !nav) return;
      const focusables = [brandRef.current, ...Array.from(nav.querySelectorAll<HTMLElement>("a[href]")), toggleRef.current]
        .filter((element): element is HTMLElement => !!element && element.getClientRects().length > 0);
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;
      if (event.shiftKey && (active === first || !focusables.includes(active as HTMLElement))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || !focusables.includes(active as HTMLElement))) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 861px)");
    const onChange = () => { if (query.matches) setMobileMenuOpen(false); };
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const subject = String(data.get("subject") ?? "Project inquiry");
    const message = String(data.get("message") ?? "");
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    window.location.href = `mailto:xckeel@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setEmailOpened(true);
    window.setTimeout(() => setEmailOpened(false), 5000);
  };

  return (
    <div className="site">
      <a className="skip-link" href="#main">Skip to content</a>

      <header className={`masthead${scrolled ? " is-scrolled" : ""}`}>
        <div className="masthead-inner">
          <a href="#home" className="brand" aria-label="Exequiel Valenton, back to top" ref={brandRef}>
            <span className="brand-mark">EV</span>
            <span className="brand-name">Exequiel Valenton</span>
          </a>
          <nav className={`primary-nav${mobileMenuOpen ? " is-open" : ""}`} id="primaryNav" aria-label="Primary" ref={navRef}>
            {navItems.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link${activeSection === item.id ? " is-active" : ""}`}
                aria-current={activeSection === item.id ? "true" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="nav-index">{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </a>
            ))}
            <p className="nav-meta">Manila, Philippines · <LocalTime /> PHT</p>
          </nav>
          <div className="masthead-side">
            <p className="masthead-status"><span className="status-dot" /> Available for projects</p>
            <p className="masthead-clock"><LocalTime /> <span>PHT</span></p>
          </div>
          <button
            className={`nav-toggle${mobileMenuOpen ? " is-open" : ""}`}
            type="button"
            ref={toggleRef}
            aria-expanded={mobileMenuOpen}
            aria-controls="primaryNav"
            aria-label={mobileMenuOpen ? "Close navigation" : "Open navigation"}
            onClick={() => setMobileMenuOpen((value) => !value)}
          >
            <span className="nav-toggle-text">{mobileMenuOpen ? "Close" : "Menu"}</span>
            <span className="nav-toggle-icon" aria-hidden="true"><span /><span /></span>
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero" id="home">
          <div className="hero-meta" data-reveal>
            <span>Portfolio № 01</span>
            <span>Manila, Philippines</span>
            <span>Creative Designer</span>
          </div>

          <div className="hero-stage">
            <h1 className="hero-name" data-reveal>
              <span className="hero-name-line">Exequiel</span>
              <span className="hero-name-line hero-name-line--last">
                <em>Valenton</em><span className="hero-period">.</span>
              </span>
            </h1>
            <figure className="hero-portrait" data-reveal>
              <div className="hero-portrait-frame">
                <img src={profileImage} alt="Portrait of Exequiel Valenton" />
              </div>
              <figcaption>
                <span>Fig. 01</span>
                <span>The designer, in person</span>
              </figcaption>
            </figure>
          </div>

          <div className="hero-foot" data-reveal>
            <p className="hero-lead">
              Multi-disciplinary designer shaping brands, interfaces and motion from the Philippines.
              I turn strategy into visual systems that feel considered at every touchpoint.
            </p>
            <div className="hero-practice">
              <p className="eyebrow">Practice</p>
              <ol>
                {["UI/UX Design", "Graphic Design", "Brand Design", "Video Editing"].map((item, index) => (
                  <li key={item}><span>{String(index + 1).padStart(2, "0")}</span>{item}</li>
                ))}
              </ol>
            </div>
            <a className="hero-scroll" href="#about">
              Scroll to explore <span><Icon name="ph-arrow-down" /></span>
            </a>
          </div>
        </section>

        <section className="section about" id="about">
          <div className="section-head" data-reveal>
            <p className="section-label"><span>01</span> About</p>
            <div className="section-head-main">
              <h2 className="section-title">A designer&apos;s eye, a builder&apos;s <em>discipline</em>.</h2>
              <p className="section-note">
                Five years across brand, product and motion, with an obsession for the details
                that make work feel finished.
              </p>
            </div>
          </div>

          <div className="about-body">
            <div className="about-copy" data-reveal>
              <p className="about-lead">
                I&apos;m Exequiel Valenton, a multi-disciplinary creative designer based in the Philippines.
              </p>
              <p>
                I specialize in building digital experiences that are both beautiful and functional,
                with expertise spanning UI/UX design, graphic design, video editing and brand management.
              </p>
              <p>
                I bring a holistic approach to every project and use AI-powered tools to push creative
                boundaries without losing the judgment that makes the work mine. My philosophy is simple:
                clean aesthetics, user-centric thinking and purposeful storytelling.
              </p>
              <blockquote className="pull-quote">
                <p>&ldquo;Design is not just what it looks like and feels like. Design is how it works.&rdquo;</p>
                <cite>Steve Jobs</cite>
              </blockquote>
            </div>
            <aside className="about-facts" data-reveal>
              <dl className="fact-list">
                <div><dt>Based in</dt><dd>Philippines</dd></div>
                <div><dt>Focus</dt><dd>Brand · Interface · Motion</dd></div>
                <div><dt>Approach</dt><dd>Human-centered, AI-assisted</dd></div>
                <div><dt>Status</dt><dd>Available for projects</dd></div>
              </dl>
              <div className="about-stats">
                <div><strong>5+</strong><span>Years of experience</span></div>
                <div><strong>10+</strong><span>Projects delivered</span></div>
                <div><strong>5</strong><span>Happy clients</span></div>
              </div>
            </aside>
          </div>
        </section>

        <section className="section work" id="work">
          <div className="section-head" data-reveal>
            <p className="section-label"><span>02</span> Selected Work</p>
            <div className="section-head-main">
              <h2 className="section-title">Projects with a point of <em>view</em>.</h2>
              <p className="section-note">
                A selection of brand, product, print and motion work. Open any project for the full story.
              </p>
            </div>
          </div>

          <div className="work-toolbar" data-reveal>
            <div className="work-filters" role="group" aria-label="Filter projects by discipline">
              {filters.map((filter) => {
                const count = filter.value === "all"
                  ? projects.length
                  : projects.filter((project) => project.category === filter.value).length;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    className={`filter-btn${activeFilter === filter.value ? " is-active" : ""}`}
                    aria-pressed={activeFilter === filter.value}
                    onClick={() => setActiveFilter(filter.value)}
                  >
                    {filter.label} <span className="filter-count">{String(count).padStart(2, "0")}</span>
                  </button>
                );
              })}
            </div>
            <p className="work-toolbar-note" role="status">
              {String(activeFilter === "all" ? projects.length : projects.filter((project) => project.category === activeFilter).length).padStart(2, "0")}
              {" / "}
              {String(projects.length).padStart(2, "0")} projects
            </p>
          </div>

          <ol className="work-list">
            {projects.map((project, index) => {
              const isHidden = activeFilter !== "all" && activeFilter !== project.category;
              return (
                <li className={`work-item${isHidden ? " is-hidden" : ""}`} key={project.title}>
                  <button
                    className="work-row"
                    type="button"
                    aria-haspopup="dialog"
                    aria-label={`View project: ${project.title}`}
                    onClick={() => setSelectedProject(project)}
                  >
                    <span className="work-index">{String(index + 1).padStart(2, "0")}</span>
                    <span className="work-thumb">
                      <img src={project.image} alt="" loading="lazy" decoding="async" />
                    </span>
                    <span className="work-main">
                      <span className="work-title">{project.title}</span>
                      <span className="work-cat">{project.categoryName}</span>
                    </span>
                    <span className="work-tags">{project.tags.join(" / ")}</span>
                    <span className="work-year">{project.year}</span>
                    <span className="work-arrow"><Icon name="ph-arrow-up-right" bold /></span>
                  </button>
                </li>
              );
            })}
          </ol>
        </section>

        <section className="section capabilities" id="capabilities">
          <div className="section-head" data-reveal>
            <p className="section-label"><span>03</span> Capabilities</p>
            <div className="section-head-main">
              <h2 className="section-title">A full stack of <em>creative</em> skills.</h2>
              <p className="section-note">
                From the first sketch to the final export: design, brand, motion and the tools
                that make them move faster.
              </p>
            </div>
          </div>

          <div className="capability-list">
            {capabilities.map((capability, index) => (
              <article className="capability" key={capability.title} data-reveal>
                <p className="capability-index">{String(index + 1).padStart(2, "0")}</p>
                <div className="capability-main">
                  <h3>{capability.title}</h3>
                  <p>{capability.description}</p>
                </div>
                <ul className="capability-tools" aria-label={`Tools for ${capability.title}`}>
                  {capability.tools.map((tool) => <li key={tool}>{tool}</li>)}
                </ul>
              </article>
            ))}
          </div>

          <div className="toolkit" data-reveal>
            <p className="rail-label">Toolkit</p>
            <div className="toolkit-grid">
              {toolkit.map((group) => (
                <div className="toolkit-group" key={group.label}>
                  <h3>{group.label}</h3>
                  <ul>
                    {group.tools.map((tool) => <li key={tool}>{tool}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="process" data-reveal>
            <p className="rail-label">Process</p>
            <ol className="process-list">
              {processSteps.map((step) => (
                <li className="process-step" key={step.title}>
                  <span>{step.index}</span>
                  <h4>{step.title}</h4>
                  <p>{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="contact" id="contact">
          <div className="contact-inner">
            <div className="contact-head" data-reveal>
              <p className="section-label section-label--light"><span>04</span> Contact</p>
              <h2 className="contact-title">
                Let&apos;s make something <em>worth keeping</em><span className="contact-period">.</span>
              </h2>
              <p className="contact-lead">
                Have a brand to build, a product to shape or a story to cut? I&apos;m open to
                freelance projects and full-time roles.
              </p>
            </div>

            <div className="contact-grid">
              <div className="contact-details" data-reveal>
                <div className="contact-block">
                  <p className="eyebrow">Email</p>
                  <a className="contact-email" href="mailto:xckeel@gmail.com">xckeel@gmail.com</a>
                </div>
                <dl className="contact-facts">
                  <div><dt>Location</dt><dd>Philippines</dd></div>
                  <div><dt>Working hours</dt><dd>Mon–Fri, 9AM–6PM (GMT+8)</dd></div>
                  <div><dt>Status</dt><dd>Available for projects</dd></div>
                </dl>
                <div className="contact-socials">
                  <p className="eyebrow">Elsewhere</p>
                  <div>
                    {[["LinkedIn", "https://www.linkedin.com/in/exequiel-valenton/"]].map(([name, href]) => (
                      <a key={name} href={href} aria-label={name} target="_blank" rel="noreferrer">{name} <span aria-hidden="true">↗</span></a>
                    ))}
                  </div>
                </div>
              </div>

              <form className="contact-form" onSubmit={handleContactSubmit} data-reveal>
                <div className="field-row">
                  <label className="field">
                    <span>Name</span>
                    <input type="text" name="name" placeholder="John Doe" required />
                  </label>
                  <label className="field">
                    <span>Email</span>
                    <input type="email" name="email" placeholder="john@example.com" required />
                  </label>
                </div>
                <label className="field">
                  <span>Subject</span>
                  <input type="text" name="subject" placeholder="Project inquiry" required />
                </label>
                <label className="field">
                  <span>Message</span>
                  <textarea name="message" rows={4} placeholder="Tell me about your project..." required />
                </label>
                <button className="btn-light" type="submit" disabled={emailOpened}>
                  {emailOpened ? "Opening email" : "Send message"}
                  <Icon name={emailOpened ? "ph-envelope-simple" : "ph-arrow-up-right"} bold />
                </button>
                <p className="form-note" role="status">
                  {emailOpened
                    ? "Your email app should open with the message ready to send."
                    : "This opens your email app with the message prepared. Replies within 24 hours."}
                </p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-inner">
          <div className="footer-top">
            <a className="footer-brand" href="#home">Exequiel Valenton<span>.</span></a>
            <nav className="footer-nav" aria-label="Footer">
              {navItems.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
            </nav>
            <a className="footer-top-link" href="#home">Back to top <span aria-hidden="true">↑</span></a>
          </div>
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Exequiel Valenton. All rights reserved.</p>
            <p>Manila, Philippines — <span><LocalTime /></span> PHT</p>
            <p>Designed &amp; built with care.</p>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelect={setSelectedProject}
      />
    </div>
  );
}

export default App;
