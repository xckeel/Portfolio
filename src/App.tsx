import { useCallback, useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import profileImage from "../assets/images/profile.png";
import brandImage from "../assets/images/projects/brand-identity.svg";
import mobileImage from "../assets/images/projects/mobile-app-redesign.svg";
import socialImage from "../assets/images/projects/social-campaign.svg";
import videoImage from "../assets/images/projects/promotional-video.svg";
import packagingImage from "../assets/images/projects/packaging-design.svg";
import dashboardImage from "../assets/images/projects/dashboard-interface.svg";

type Project = {
  category: "branding" | "uiux" | "graphic" | "video";
  categoryName: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  tags: string[];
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
  },
  {
    category: "uiux",
    categoryName: "UI/UX Design",
    title: "Mobile App Redesign",
    description: "User-centered redesign focusing on improved navigation, accessibility, and visual consistency.",
    image: mobileImage,
    imageAlt: "Mobile travel app redesign with a destination photograph, booking details, and a clear call to action",
    tags: ["Figma", "Prototyping", "Research"],
  },
  {
    category: "graphic",
    categoryName: "Graphic Design",
    title: "Social Media Campaign",
    description: "A series of eye-catching social media visuals designed for maximum engagement and brand recall.",
    image: socialImage,
    imageAlt: "Colorful social media campaign artwork with a bold editorial portrait and promotional typography",
    tags: ["Canva", "Photoshop", "Social"],
  },
  {
    category: "video",
    categoryName: "Video Editing",
    title: "Promotional Video",
    description: "Dynamic promotional video with motion graphics, transitions, and professional color grading.",
    image: videoImage,
    imageAlt: "Cinematic promotional video frame featuring a dramatic twilight mountain landscape and a play symbol",
    tags: ["Premiere Pro", "After Effects", "Motion"],
  },
  {
    category: "branding",
    categoryName: "Brand Design",
    title: "Packaging Design",
    description: "Premium product packaging with a modern aesthetic that enhances shelf appeal and brand recognition.",
    image: packagingImage,
    imageAlt: "Minimal botanical skincare packaging with sage-green labels on a bottle and product box",
    tags: ["Illustrator", "Packaging", "Print"],
  },
  {
    category: "uiux",
    categoryName: "UI/UX Design",
    title: "Dashboard Interface",
    description: "Clean analytics dashboard with intuitive data visualization and dark/light mode theming.",
    image: dashboardImage,
    imageAlt: "Dark analytics dashboard UI showing revenue figures, a monthly chart, and an activity feed",
    tags: ["Figma", "UI Design", "Dashboard"],
  },
];

const filters = [
  ["all", "All"],
  ["branding", "Branding"],
  ["uiux", "UI/UX"],
  ["graphic", "Graphic Design"],
  ["video", "Video"],
] as const;

const skillCards = [
  {
    title: "UI/UX Design",
    icon: "ph-figma-logo",
    description: "Creating intuitive, user-centered digital experiences with wireframing, prototyping, and user research.",
    skills: [["Figma", 95], ["Prototyping", 90], ["User Research", 85]],
    className: "skill-large",
    delay: 0,
  },
  {
    title: "Graphic Design",
    icon: "ph-paint-brush",
    description: "Visual storytelling through layouts, illustrations, and print-ready artwork.",
    skills: [["Photoshop", 92], ["Illustrator", 88]],
    className: "",
    delay: 100,
  },
  {
    title: "Video Editing",
    icon: "ph-video-camera",
    description: "Professional editing, color grading, transitions, and motion graphics.",
    skills: [["Premiere Pro", 90], ["After Effects", 82]],
    className: "",
    delay: 200,
  },
  {
    title: "Brand Design",
    icon: "ph-trademark-registered",
    description: "Building cohesive brand identities from strategy to execution across all touchpoints.",
    skills: [["Brand Strategy", 88], ["Identity Systems", 90]],
    className: "",
    delay: 100,
  },
  {
    title: "AI-Powered Multidisciplinary Creative Designer",
    icon: "ph-robot",
    description: "Leveraging cutting-edge AI tools to accelerate creative workflows and explore new frontiers in design.",
    skills: [],
    className: "skill-wide",
    delay: 200,
  },
];

const toolNames = [
  "Figma", "Adobe Photoshop", "Illustrator", "After Effects", "Premiere Pro",
  "Canva", "CapCut", "Midjourney", "ChatGPT",
];

const aiTools = [
  ["ph-sparkle", "OpenArt.ai"],
  ["ph-chat-centered-text", "Antigravity"],
  ["ph-chat-centered-text", "Claude"],
  ["ph-chat-centered-text", "ChatGPT"],
  ["ph-magic-wand", "Generative AI"],
  ["ph-image-square", "AI Image Tools"],
];

const swarmPhases = [
  { label: "Navigation", scrollTarget: "#home", selector: "#navbar" },
  { label: "Hero composition", scrollTarget: "#home", selector: "#home .bento-card" },
  { label: "About & expertise", scrollTarget: "#about", selector: "#about .section-header, #about .about-grid > *" },
  { label: "Selected projects", scrollTarget: "#projects", selector: "#projects .section-header, #projects .project-filters, #projects .project-card" },
  { label: "Skills & capabilities", scrollTarget: "#skills", selector: "#skills .section-header, #skills .skill-card" },
  { label: "Contact experience", scrollTarget: "#contact", selector: "#contact .section-header, #contact .contact-grid > *" },
  { label: "Portfolio signature", scrollTarget: ".footer", selector: ".footer" },
];

const agentNames = ["Designer 01", "Builder 02", "Motion 03", "Studio 04"];
const wait = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

function Icon({ name, bold = false, fill = false, className = "" }: { name: string; bold?: boolean; fill?: boolean; className?: string }) {
  return <i className={`ph${bold ? "-bold" : fill ? "-fill" : ""} ${name} ${className}`.trim()} aria-hidden="true" />;
}

function SectionHeading({
  icon,
  label,
  children,
  subtitle,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
  subtitle?: string;
}) {
  return (
    <div className="section-header" data-aos="fade-up">
      <p className="section-tag"><Icon name={icon} /> {label}</p>
      <h2 className="section-title">{children}</h2>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
    </div>
  );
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
              <p className="project-modal-eyebrow">{project.categoryName}</p>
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
              <p className="project-modal-list-label">THE COLLECTION</p>
              <h3 id="projectModalListTitle">Projects in {collectionName}</h3>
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

function SwarmRebuild() {
  const [open, setOpen] = useState(false);
  const [complete, setComplete] = useState(false);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("Ready to rebuild the portfolio");
  const [clickingAgent, setClickingAgent] = useState<number | null>(null);
  const agentsRef = useRef<(HTMLDivElement | null)[]>([]);
  const targetsRef = useRef<HTMLElement[]>([]);
  const targetPositions = useRef(agentNames.map(() => ({ x: 0, y: 0 })));
  const positionFrame = useRef(0);
  const runId = useRef(0);
  const previousScroll = useRef(0);
  const reducedMotion = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => { reducedMotion.current = mediaQuery.matches; };
    update();
    mediaQuery.addEventListener("change", update);
    return () => mediaQuery.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!open || reducedMotion.current) return;
    const positions = agentsRef.current.map((_, index) => ({
      x: window.innerWidth * (0.25 + index * 0.16),
      y: window.innerHeight * (0.25 + (index % 2) * 0.38),
    }));
    targetPositions.current = positions;
    agentsRef.current.forEach((agent, index) => {
      if (agent) {
        agent.style.transform = `translate3d(${positions[index].x}px, ${positions[index].y}px, 0)`;
        agent.classList.add("is-visible");
      }
    });

    let previousTime = 0;
    const animate = (time: number) => {
      const elapsed = previousTime ? Math.min((time - previousTime) / 1000, 0.05) : 0.016;
      previousTime = time;
      const easing = 1 - Math.exp(-11 * elapsed);
      agentsRef.current.forEach((agent, index) => {
        if (!agent) return;
        const current = agent.dataset.position?.split(",").map(Number) ?? [0, 0];
        const target = targetPositions.current[index];
        const x = current[0] + (target.x - current[0]) * easing;
        const y = current[1] + (target.y - current[1]) * easing;
        agent.dataset.position = `${x},${y}`;
        agent.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      positionFrame.current = window.requestAnimationFrame(animate);
    };
    agentsRef.current.forEach((agent, index) => {
      if (agent) agent.dataset.position = `${positions[index].x},${positions[index].y}`;
    });
    positionFrame.current = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(positionFrame.current);
  }, [open]);

  const restoreTargets = useCallback(() => {
    targetsRef.current.forEach((element) => {
      element.classList.remove("swarm-pending", "swarm-revealed");
      element.classList.add("aos-animate");
    });
  }, []);

  const runExperience = useCallback(async (replay = false) => {
    const id = ++runId.current;
    if (!replay) previousScroll.current = window.scrollY;
    setOpen(true);
    setComplete(false);
    setProgress(0);
    setStatus("Preparing a blank canvas...");
    document.body.classList.remove("swarm-complete");
    document.body.classList.add("swarm-active");

    const uniqueTargets = new Set<HTMLElement>();
    for (const phase of swarmPhases) {
      document.querySelectorAll<HTMLElement>(phase.selector).forEach((element) => uniqueTargets.add(element));
    }
    targetsRef.current = [...uniqueTargets];
    targetsRef.current.forEach((element) => {
      element.classList.remove("swarm-revealed");
      element.classList.add("swarm-pending");
    });

    const motionPause = (duration: number) => wait(reducedMotion.current ? 0 : duration);
    window.scrollTo({ top: 0, behavior: reducedMotion.current ? "auto" : "smooth" });
    await motionPause(850);
    if (id !== runId.current) return;

    setStatus("Connecting the simulated creative agents...");
    await motionPause(500);
    if (id !== runId.current) return;

    for (const [phaseIndex, phase] of swarmPhases.entries()) {
      const destination = document.querySelector<HTMLElement>(phase.scrollTarget);
      if (phaseIndex > 0 && destination) {
        destination.scrollIntoView({ behavior: reducedMotion.current ? "auto" : "smooth", block: "start" });
        await motionPause(650);
        if (id !== runId.current) return;
      }

      const elements = Array.from(document.querySelectorAll<HTMLElement>(phase.selector))
        .filter((element) => targetsRef.current.includes(element));
      setStatus(`Reconstructing ${phase.label.toLowerCase()}...`);
      const positions = elements.map((element) => {
        const rect = element.getBoundingClientRect();
        return {
          x: Math.max(18, Math.min(window.innerWidth - 18, rect.left + rect.width * 0.58)),
          y: Math.max(24, Math.min(window.innerHeight - 24, rect.top + Math.min(rect.height * 0.28, 90))),
        };
      });
      positions.forEach((position, index) => {
        const agentIndex = index % agentNames.length;
        const offset = agentIndex % 2 ? 12 : -12;
        targetPositions.current[agentIndex] = {
          x: Math.max(18, Math.min(window.innerWidth - 18, position.x + offset)),
          y: Math.max(24, Math.min(window.innerHeight - 24, position.y + offset)),
        };
      });
      await motionPause(220);
      if (id !== runId.current) return;

      for (const [index, element] of elements.entries()) {
        element.classList.remove("swarm-pending");
        element.classList.add("aos-animate", "swarm-revealed");
        setProgress(Math.round((targetsRef.current.filter((target) => !target.classList.contains("swarm-pending")).length / targetsRef.current.length) * 100));
        setClickingAgent(index % agentNames.length);
        await motionPause(65);
        if (id !== runId.current) return;
      }
      setClickingAgent(null);
    }

    restoreTargets();
    setProgress(100);
    setStatus("Reconstruction complete — every section restored.");
    setComplete(true);
    document.body.classList.remove("swarm-active");
    document.body.classList.add("swarm-complete");
    window.scrollTo({ top: 0, behavior: reducedMotion.current ? "auto" : "smooth" });
  }, [restoreTargets]);

  const skipExperience = useCallback(() => {
    runId.current += 1;
    restoreTargets();
    setProgress(100);
    setStatus("Animation skipped — portfolio restored.");
    setOpen(false);
    setComplete(false);
    setClickingAgent(null);
    document.body.classList.remove("swarm-active", "swarm-complete");
    window.scrollTo({ top: previousScroll.current, behavior: "auto" });
  }, [restoreTargets]);

  const closeExperience = useCallback(() => {
    runId.current += 1;
    setOpen(false);
    setComplete(false);
    document.body.classList.remove("swarm-active", "swarm-complete");
  }, []);

  useEffect(() => () => {
    runId.current += 1;
    document.body.classList.remove("swarm-active", "swarm-complete");
  }, []);

  useEffect(() => {
    if (!open && !complete) return;
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape" && complete) closeExperience();
      else if (event.key === "Escape" && open) skipExperience();
      if (open && !complete && event.key === "Tab") {
        event.preventDefault();
        document.getElementById("swarmSkip")?.focus();
      }
    };
    const onWheel = (event: WheelEvent) => {
      if (open) event.preventDefault();
    };
    const onTouchMove = (event: TouchEvent) => {
      if (open) event.preventDefault();
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("wheel", onWheel, { passive: false });
    document.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("wheel", onWheel);
      document.removeEventListener("touchmove", onTouchMove);
    };
  }, [open, complete, closeExperience, skipExperience]);

  useEffect(() => {
    if (open && !complete) document.getElementById("swarmSkip")?.focus({ preventScroll: true });
    if (complete) document.querySelector<HTMLButtonElement>(".swarm-action-primary")?.focus({ preventScroll: true });
  }, [open, complete]);

  return (
    <>
      <button
        className="swarm-launch"
        type="button"
        aria-haspopup="dialog"
        aria-controls="swarmStage"
        aria-expanded={open}
        onClick={() => void runExperience(false)}
      >
        <Icon name="ph-sparkle" />
        <span>{complete ? "Replay Swarm" : "Swarm Rebuild"}</span>
      </button>
      {(open || complete) && (
        <div
          className={`swarm-stage is-open${complete ? " is-complete" : " is-revealing"}`}
          id="swarmStage"
          role="dialog"
          aria-labelledby="swarmTitle"
          aria-modal={open && !complete}
        >
          <div className="swarm-veil" />
          <div className="swarm-agents" aria-hidden="true">
            {agentNames.map((name, index) => (
              <div
                className={`swarm-agent${clickingAgent === index ? " is-clicking" : ""}`}
                key={name}
                ref={(element) => { agentsRef.current[index] = element; }}
              >
                <svg className="swarm-agent-pointer" viewBox="0 0 22 27" aria-hidden="true">
                  <path d="M2 1.5 19.2 15l-7.1 1.1-3.8 7.1L2 1.5Z" />
                </svg>
                <span className="swarm-agent-label">{name}</span>
              </div>
            ))}
          </div>
          <section className="swarm-console" aria-labelledby="swarmTitle">
            <div className="swarm-console-top">
              <div className="swarm-brand">
                <span className="swarm-brand-mark"><Icon name="ph-circles-three-plus" /></span>
                <div>
                  <p className="swarm-kicker">CREATIVE SYSTEMS / 001</p>
                  <h2 id="swarmTitle">Swarm Rebuild</h2>
                </div>
              </div>
              <span className="swarm-live"><span /> LIVE SESSION</span>
            </div>
            <p className="swarm-status" aria-live="polite">{status}</p>
            <div
              className="swarm-progress-track"
              role="progressbar"
              aria-label="Portfolio reconstruction progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <span className="swarm-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <div className="swarm-console-bottom">
              <span className="swarm-progress-label">{progress}% <span>assembled</span></span>
              <span className="swarm-agent-count"><Icon name="ph-users-three" /> 4 simulated agents</span>
            </div>
            <div className="swarm-actions">
              {!complete ? (
                <button className="swarm-action swarm-action-muted" id="swarmSkip" type="button" onClick={skipExperience}>
                  Skip animation <span aria-hidden="true">↗</span>
                </button>
              ) : (
                <>
                  <button className="swarm-action swarm-action-primary" type="button" onClick={() => void runExperience(true)}>
                    <Icon name="ph-arrow-clockwise" /> Replay experience
                  </button>
                  <button className="swarm-action swarm-action-muted" type="button" onClick={closeExperience}>
                    Return to portfolio <span aria-hidden="true">↗</span>
                  </button>
                </>
              )}
            </div>
          </section>
        </div>
      )}
    </>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [localTime, setLocalTime] = useState("--:--:-- PM");
  const [sent, setSent] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const updateClock = () => setLocalTime(new Intl.DateTimeFormat("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
      timeZone: "Asia/Manila",
    }).format(new Date()));
    updateClock();
    const interval = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(interval);
  }, []);

  useEffect(() => {
    const glow = document.getElementById("cursorGlow");
    const canvas = document.getElementById("cursorSwarm") as HTMLCanvasElement | null;
    const context = canvas?.getContext("2d");
    const canAnimate = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    if (!glow || !canvas || !context || !canAnimate) return;

    const particles = Array.from({ length: 16 }, (_, index) => ({
      x: 0,
      y: 0,
      size: Math.max(1.5, 5 - index * 0.22),
    }));
    let pointerX = 0;
    let pointerY = 0;
    let frame = 0;
    let hasPointer = false;

    const resizeCanvas = () => {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(window.innerWidth * ratio);
      canvas.height = Math.round(window.innerHeight * ratio);
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
    };
    const draw = () => {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach((particle, index) => {
        const targetX = index === 0 ? pointerX : particles[index - 1].x;
        const targetY = index === 0 ? pointerY : particles[index - 1].y;
        particle.x += (targetX - particle.x) * (index === 0 ? 0.34 : 0.28);
        particle.y += (targetY - particle.y) * (index === 0 ? 0.34 : 0.28);
        context.beginPath();
        context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        context.fillStyle = `rgba(34, 211, 238, ${0.72 - index * 0.035})`;
        context.shadowBlur = index < 5 ? 12 : 4;
        context.shadowColor = "rgba(34, 211, 238, 0.8)";
        context.fill();
      });
      context.shadowBlur = 0;
      frame = hasPointer ? window.requestAnimationFrame(draw) : 0;
    };
    const onPointerMove = (event: MouseEvent) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      glow.style.left = `${pointerX}px`;
      glow.style.top = `${pointerY}px`;
      if (!hasPointer) {
        hasPointer = true;
        particles.forEach((particle) => {
          particle.x = pointerX;
          particle.y = pointerY;
        });
      }
      canvas.classList.add("active");
      if (!frame) frame = window.requestAnimationFrame(draw);
    };
    const onPointerLeave = () => {
      hasPointer = false;
      canvas.classList.remove("active");
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
    };

    window.addEventListener("resize", resizeCanvas);
    document.addEventListener("mousemove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    resizeCanvas();
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      document.removeEventListener("mousemove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!window.matchMedia("(min-width: 769px)").matches) return;
    const cards = Array.from(document.querySelectorAll<HTMLElement>(".bento-card"));
    const onMouseMove = (event: MouseEvent) => {
      const card = event.currentTarget as HTMLElement;
      const rect = card.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((event.clientY - rect.top - centerY) / centerY) * -3;
      const rotateY = ((event.clientX - rect.left - centerX) / centerX) * 3;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    };
    const onMouseLeave = (event: MouseEvent) => {
      (event.currentTarget as HTMLElement).style.transform = "";
    };
    cards.forEach((card) => {
      card.addEventListener("mousemove", onMouseMove);
      card.addEventListener("mouseleave", onMouseLeave);
    });
    return () => cards.forEach((card) => {
      card.removeEventListener("mousemove", onMouseMove);
      card.removeEventListener("mouseleave", onMouseLeave);
    });
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        const delay = Number(element.dataset.aosDelay ?? 0);
        window.setTimeout(() => element.classList.add("aos-animate"), reducedMotion ? 0 : delay);
        observer.unobserve(element);
      });
    }, { rootMargin: "0px 0px -80px 0px", threshold: 0.1 });
    document.querySelectorAll<HTMLElement>("[data-aos]").forEach((element) => observer.observe(element));

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        const target = Number(element.dataset.target);
        const start = performance.now();
        const duration = reducedMotion ? 0 : 2000;
        const tick = (time: number) => {
          const progress = Math.min((time - start) / duration, 1);
          element.textContent = String(Math.floor((1 - Math.pow(1 - progress, 3)) * target));
          if (progress < 1) window.requestAnimationFrame(tick);
          else element.textContent = String(target);
        };
        window.requestAnimationFrame(tick);
        counterObserver.unobserve(element);
      });
    }, { threshold: 0.5 });
    document.querySelectorAll<HTMLElement>(".counter").forEach((element) => counterObserver.observe(element));

    const barObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target as HTMLElement;
        if (element.classList.contains("skill-fill")) {
          element.style.setProperty("--target-width", `${element.dataset.width}%`);
        }
        element.classList.add("animate");
        barObserver.unobserve(element);
      });
    }, { threshold: 0.3 });
    document.querySelectorAll<HTMLElement>(".exp-bar-fill, .skill-fill").forEach((element) => barObserver.observe(element));

    const onScroll = () => {
      setScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 400);
      const currentY = window.scrollY + 150;
      document.querySelectorAll<HTMLElement>("section[id]").forEach((section) => {
        if (currentY < section.offsetTop || currentY >= section.offsetTop + section.offsetHeight) return;
        document.querySelectorAll<HTMLAnchorElement>(".nav-link").forEach((link) => {
          link.classList.toggle("active", link.hash === `#${section.id}`);
        });
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      observer.disconnect();
      counterObserver.disconnect();
      barObserver.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const handleProjectKeyDown = (event: KeyboardEvent<HTMLElement>, project: Project) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedProject(project);
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    setSent(true);
    window.setTimeout(() => {
      setSent(false);
      form.reset();
    }, 3000);
  };

  return (
    <div className="min-h-screen">
      <div className="cursor-glow" id="cursorGlow" />
      <canvas className="cursor-swarm" id="cursorSwarm" aria-hidden="true" />

      <nav className={`navbar${scrolled ? " scrolled" : ""}`} id="navbar">
        <div className="nav-container">
          <a href="#home" className="nav-logo">
            <span className="logo-bracket">&lt;</span>Exequiel<span className="logo-bracket">&gt;</span>
          </a>
          <div className={`nav-links${mobileMenuOpen ? " open" : ""}`} id="navLinks">
            {["Home", "About", "Projects", "Skills", "Contact"].map((item) => (
              <a
                href={`#${item.toLowerCase()}`}
                className={`nav-link${item === "Home" ? " active" : ""}`}
                key={item}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item}
              </a>
            ))}
          </div>
          <button
            className={`nav-toggle${mobileMenuOpen ? " open" : ""}`}
            type="button"
            aria-label="Toggle navigation"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((value) => !value)}
          >
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <main>
        <section className="hero-bento" id="home">
          <div className="bento-grid">
            <div className="bento-card bento-hero" data-aos="fade-up">
              <div className="hero-badge"><span className="status-dot" /> Available for projects</div>
              <div className="hero-content">
                <p className="hero-greeting">Hello, I&apos;m</p>
                <h1 className="hero-name">Exequiel<br /><span className="accent">Valenton</span></h1>
                <p className="hero-title">UI/UX Designer · Graphic Designer · Video Editor</p>
                <p className="hero-subtitle">Brand Design · Brand Management · AI-Powered Creative</p>
                <div className="hero-cta">
                  <a href="#projects" className="btn btn-primary">View My Work <Icon name="ph-arrow-right" /></a>
                  <a href="#contact" className="btn btn-outline">Let&apos;s Talk</a>
                </div>
              </div>
              <div className="hero-decoration"><div className="orbit-ring" /><div className="orbit-ring ring-2" /><div className="orbit-ring ring-3" /></div>
            </div>

            <div className="bento-card bento-photo" data-aos="fade-up" data-aos-delay="100">
              <div className="photo-frame"><img src={profileImage} alt="Exequiel Valenton" className="profile-photo" /></div>
              <div className="photo-overlay-text"><span className="mono-tag">&lt;the creative&gt;</span></div>
            </div>

            <div className="bento-card bento-experience" data-aos="fade-up" data-aos-delay="150">
              <div className="exp-number"><span className="counter" data-target="5">0</span><span className="exp-plus">+</span></div>
              <p className="exp-label">Years of<br />Creative Experience</p>
              <div className="exp-bar"><div className="exp-bar-fill" /></div>
            </div>

            <div className="bento-card bento-location" data-aos="fade-up" data-aos-delay="200">
              <Icon name="ph-map-pin" className="icon-accent" />
              <p className="location-city">Philippines</p>
              <p className="location-time" id="localTime">{localTime}</p>
              <p className="location-zone">GMT+8</p>
            </div>

            <div className="bento-card bento-tools" data-aos="fade-up" data-aos-delay="250">
              <p className="tools-label">Tools &amp; Platforms</p>
              <div className="marquee-wrapper"><div className="marquee-track">
                {[...toolNames, ...toolNames].map((tool, index) => <span className="marquee-item" key={`${tool}-${index}`}>{tool}</span>)}
              </div></div>
            </div>

            <div className="bento-card bento-socials" data-aos="fade-up" data-aos-delay="300">
              <p className="socials-label">Connect</p>
              <div className="social-icons">
                <a href="#" className="social-icon" aria-label="LinkedIn" title="LinkedIn"><Icon name="ph-linkedin-logo" bold /></a>
                <a href="#" className="social-icon" aria-label="Behance" title="Behance"><Icon name="ph-behance-logo" bold /></a>
                <a href="#" className="social-icon" aria-label="Dribbble" title="Dribbble"><Icon name="ph-dribbble-logo" bold /></a>
                <a href="#" className="social-icon" aria-label="Instagram" title="Instagram"><Icon name="ph-instagram-logo" bold /></a>
                <a href="mailto:xckeel@gmail.com" className="social-icon" aria-label="Email" title="Email"><Icon name="ph-envelope-simple" bold /></a>
              </div>
            </div>

            <div className="bento-card bento-projects-count" data-aos="fade-up" data-aos-delay="350">
              <div className="proj-count"><span className="counter" data-target="10">0</span><span className="exp-plus">+</span></div>
              <p className="exp-label">Projects<br />Completed</p>
            </div>
          </div>
        </section>

        <section className="section about-section" id="about">
          <div className="container">
            <SectionHeading icon="ph-user" label="About Me">
              Crafting Visual Experiences<br />With <span className="accent">Purpose &amp; Passion</span>
            </SectionHeading>
            <div className="about-grid">
              <div className="about-text" data-aos="fade-right">
                <p className="about-intro">
                  I&apos;m <strong>Exequiel Valenton</strong>, a multi-disciplinary creative designer based in the Philippines.
                  I specialize in building digital experiences that are both beautiful and functional.
                </p>
                <p>
                  With expertise spanning UI/UX design, graphic design, video editing, and brand management,
                  I bring a holistic approach to every project. I leverage AI-powered tools to push creative
                  boundaries and deliver innovative solutions that captivate audiences.
                </p>
                <p>
                  My design philosophy centers on clean aesthetics, user-centric thinking, and purposeful
                  storytelling. Whether it&apos;s a brand identity, a digital product, or a motion piece —
                  I aim to create work that resonates and inspires.
                </p>
                <div className="about-highlights">
                  {[
                    ["ph-paint-brush", "Brand & Visual Design", "Logo, Identity, Print & Digital"],
                    ["ph-layout", "UI/UX Design", "Web & Mobile App Interfaces"],
                    ["ph-video-camera", "Video & Motion", "Editing, Motion Graphics, Reels"],
                    ["ph-robot", "AI-Powered Creative", "Midjourney, ChatGPT, Generative AI"],
                  ].map(([icon, title, caption]) => (
                    <div className="highlight-item" key={title}>
                      <Icon name={icon} fill />
                      <div><strong>{title}</strong><span>{caption}</span></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="about-visual" data-aos="fade-left">
                <div className="about-card-stack">
                  {[
                    ["ph-smiley", 5, "Happy Clients"],
                    ["ph-trophy", 10, "Projects Done"],
                    ["ph-coffee", 55, "Cups of Coffee"],
                  ].map(([icon, count, label]) => (
                    <div className="about-stat-card" key={String(label)}>
                      <Icon name={String(icon)} fill />
                      <div><span className="stat-num counter" data-target={Number(count)}>0</span>+<span className="stat-text">{label}</span></div>
                    </div>
                  ))}
                  <div className="about-philosophy">
                    <p>&quot;Design is not just what it looks like and feels like. Design is how it works.&quot;</p>
                    <span>— Steve Jobs</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="container">
            <SectionHeading icon="ph-folder-open" label="Featured Work">
              Selected <span className="accent">Projects</span>
            </SectionHeading>
            <div className="project-filters" data-aos="fade-up">
              {filters.map(([value, label]) => (
                <button
                  className={`filter-btn${activeFilter === value ? " active" : ""}`}
                  type="button"
                  key={value}
                  aria-pressed={activeFilter === value}
                  onClick={() => setActiveFilter(value)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div className="projects-grid">
              {projects.map((project, index) => (
                <article
                  className={`project-card${activeFilter !== "all" && activeFilter !== project.category ? " hidden" : ""}`}
                  data-category={project.category}
                  data-aos="fade-up"
                  data-aos-delay={(index % 3) * 100}
                  key={project.title}
                  tabIndex={0}
                  role="button"
                  aria-haspopup="dialog"
                  aria-label={`View project: ${project.title}`}
                  onClick={() => setSelectedProject(project)}
                  onKeyDown={(event) => handleProjectKeyDown(event, project)}
                >
                  <div className="project-thumb">
                    <img className="project-image" src={project.image} alt={project.imageAlt} loading="lazy" decoding="async" />
                    <div className="project-overlay"><span className="project-link-btn" aria-hidden="true"><Icon name="ph-arrow-up-right" bold /></span></div>
                  </div>
                  <div className="project-info">
                    <span className="project-cat">{project.categoryName}</span>
                    <h3 className="project-name">{project.title}</h3>
                    <p className="project-desc">{project.description}</p>
                    <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section skills-section" id="skills">
          <div className="container">
            <SectionHeading icon="ph-lightning" label="Skills & Expertise">
              What I <span className="accent">Bring to the Table</span>
            </SectionHeading>
            <div className="skills-bento">
              {skillCards.map((card) => (
                <div className={`skill-card ${card.className}`} data-aos="fade-up" data-aos-delay={card.delay} key={card.title}>
                  <div className="skill-icon-wrap"><Icon name={card.icon} fill /></div>
                  <h3>{card.title}</h3>
                  <p>{card.description}</p>
                  {!!card.skills.length && (
                    <div className="skill-bar-group">
                      {card.skills.map(([name, value]) => (
                        <div className="skill-bar-item" key={name}>
                          <span>{name}</span>
                          <div className="skill-bar"><div className="skill-fill" data-width={value} /></div>
                        </div>
                      ))}
                    </div>
                  )}
                  {card.title.startsWith("AI-Powered") && (
                    <div className="ai-tools-row">
                      {aiTools.map(([icon, name]) => <div className="ai-tool-chip" key={name}><Icon name={icon} /> {name}</div>)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <SectionHeading
              icon="ph-chat-circle"
              label="Get in Touch"
              subtitle="Have a project in mind? I&apos;d love to hear from you. Send me a message and let&apos;s start a conversation."
            >
              Let&apos;s Create Something<br /><span className="accent">Amazing Together</span>
            </SectionHeading>
            <div className="contact-grid">
              <div className="contact-form-wrap" data-aos="fade-right">
                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <div className="input-wrap"><Icon name="ph-user" /><input type="text" id="name" name="name" placeholder="John Doe" required /></div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <div className="input-wrap"><Icon name="ph-envelope-simple" /><input type="email" id="email" name="email" placeholder="john@example.com" required /></div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <div className="input-wrap"><Icon name="ph-text-aa" /><input type="text" id="subject" name="subject" placeholder="Project inquiry..." required /></div>
                  </div>
                  <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <div className="input-wrap textarea-wrap"><Icon name="ph-chat-text" /><textarea id="message" name="message" rows={5} placeholder="Tell me about your project..." required /></div>
                  </div>
                  <button
                    type="submit"
                    className="btn btn-primary btn-full"
                    disabled={sent}
                    style={sent ? { background: "#22c55e" } : undefined}
                  >
                    <Icon name={sent ? "ph-check-circle" : "ph-paper-plane-tilt"} bold />
                    {sent ? "Message Sent!" : "Send Message"}
                  </button>
                </form>
              </div>
              <div className="contact-info" data-aos="fade-left">
                <div className="info-card"><div className="info-icon"><Icon name="ph-envelope-simple" fill /></div><div><h4>Email</h4><a href="mailto:xckeel@gmail.com">xckeel@gmail.com</a></div></div>
                <div className="info-card"><div className="info-icon"><Icon name="ph-map-pin" fill /></div><div><h4>Location</h4><p>Philippines</p></div></div>
                <div className="info-card"><div className="info-icon"><Icon name="ph-clock" fill /></div><div><h4>Working Hours</h4><p>Mon – Fri, 9AM – 6PM (GMT+8)</p></div></div>
                <div className="contact-socials"><p>Follow me on</p><div className="social-icons"><a href="#" className="social-icon" aria-label="LinkedIn"><Icon name="ph-linkedin-logo" bold /></a></div></div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div className="footer-left"><a href="#home" className="nav-logo"><span className="logo-bracket">&lt;</span>EV<span className="logo-bracket">/&gt;</span></a><p>Crafting visual experiences with purpose.</p></div>
          <div className="footer-right"><p>&copy; {new Date().getFullYear()} Exequiel Valenton. All rights reserved.</p></div>
        </div>
      </footer>

      <button
        className={`back-to-top${showBackToTop ? " visible" : ""}`}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <Icon name="ph-caret-up" bold />
      </button>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onSelect={setSelectedProject}
      />
      <SwarmRebuild />
    </div>
  );
}

export default App;
