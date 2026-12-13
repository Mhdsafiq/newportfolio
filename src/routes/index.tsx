import { createFileRoute } from "@tanstack/react-router";
import { motion, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import formalPic from "@/assets/safiq-formal.png";
import casualPic from "@/assets/safiq-casual.jpg";
import innoGenAward from "@/assets/blind-inno-gen-second-prize.webp";
import srishtiCertificate from "@/assets/blind-srishti-2025-certificate.webp";
import srishtiExhibition from "@/assets/blind-srishti-2025-exhibition.webp";
import projectRecognition from "@/assets/blind-project-recognition.webp";
import wearablePrototype from "@/assets/blind-assistive-wearable-prototype.webp";
import customerSupport01 from "@/assets/customer-support-01-damage-and-return-records.webp";
import customerSupport02 from "@/assets/customer-support-02-ticket-escalation-workspace.webp";
import customerSupport03 from "@/assets/customer-support-03-admin-analytics-dashboard.webp";
import customerSupport04 from "@/assets/customer-support-04-ticket-response-and-history.webp";
import customerSupport05 from "@/assets/customer-support-05-long-term-memory-dashboard.webp";
import customerSupport06 from "@/assets/customer-support-06-chat-escalation-response.webp";
import ragScreenshot from "@/assets/rag-private-document-assistant.webp";

export const Route = createFileRoute("/")({ component: Portfolio });

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const SKILLS: { group: string; items: string[]; description: string }[] = [
  {
    group: "Programming",
    description: "Primary programming language and additional language foundations.",
    items: ["Python", "Java", "C", "C++"],
  },
  {
    group: "Generative AI & Agentic AI",
    description: "Building LLM-powered applications and agent-based workflows.",
    items: ["LLMs", "Generative AI", "AI Agents", "Agentic Workflows", "CrewAI", "Groq LLaMA 3.1", "Prompt Engineering", "LLM APIs"],
  },
  {
    group: "AI & Machine Learning",
    description: "Machine learning fundamentals, deep learning and computer vision.",
    items: ["Machine Learning", "Deep Learning", "Neural Networks", "TensorFlow", "PyTorch", "scikit-learn", "Computer Vision", "OpenCV", "Model Evaluation"],
  },
  {
    group: "Data & Integration",
    description: "Preparing data and connecting AI applications to services and databases.",
    items: ["Data Preprocessing", "Exploratory Analysis", "REST APIs", "Flask", "MySQL", "SQLite"],
  },
  {
    group: "Developer Tools",
    description: "Everyday development and source-control tools.",
    items: ["Git", "GitHub", "VS Code"],
  },
];

type ProjectGalleryImage = {
  src: string;
  alt: string;
  title: string;
  detail: string;
};

type Project = {
  title: string;
  category: string;
  description: string;
  impact: string;
  technologies: string[];
  code?: string;
  extraCode?: string;
  live?: string;
  featured?: boolean;
  galleryTitle?: string;
  galleryDescription?: string;
  gallery?: ProjectGalleryImage[];
};

const CUSTOMER_SUPPORT_GALLERY: ProjectGalleryImage[] = [
  {
    src: customerSupport01,
    alt: "ShopEase admin page showing customer damage reports and return requests",
    title: "Damage Reports & Return Requests",
    detail: "Admin tables showing customer damage reports and return request records.",
  },
  {
    src: customerSupport02,
    alt: "ShopEase support ticket status summary and ticket resolution workspace",
    title: "Support Ticket & Escalation Management",
    detail: "Ticket status summary, status filters, priorities and the ticket resolution workspace.",
  },
  {
    src: customerSupport03,
    alt: "ShopEase admin analytics dashboard with customer, order, return and ticket metrics",
    title: "ShopEase Admin Dashboard",
    detail: "Operational counts and charts for customers, orders, returns, damage reports and support tickets.",
  },
  {
    src: customerSupport04,
    alt: "Customer support response and customer record history",
    title: "Ticket Response & Customer Record History",
    detail: "A support resolution response alongside order, complaint, ticket and return history.",
  },
  {
    src: customerSupport05,
    alt: "My AI Memory dashboard with short-term and long-term customer memory",
    title: "My AI Memory Dashboard",
    detail: "Customer-isolated short-term and cross-session long-term memory with saved customer facts.",
  },
  {
    src: customerSupport06,
    alt: "Customer chat showing a wrong-item complaint escalated to human support",
    title: "Customer Chat & Human Escalation",
    detail: "Assistant response to a wrong-item complaint with a high-priority ticket escalated to human support.",
  },
];

const RAG_GALLERY: ProjectGalleryImage[] = [
  {
    src: ragScreenshot,
    alt: "Private RAG Document Assistant interface with Ollama model and retrieval settings",
    title: "Private RAG Document Assistant",
    detail: "The local document assistant interface, including the Ollama model selector and retrieval configuration.",
  },
];

const FEATURED_PROJECTS: Project[] = [
  {
    title: "Object Detection & Learning Assistant for Visually Impaired People",
    category: "Computer Vision · Assistive Technology",
    description: "A camera-based assistive system that identifies nearby everyday objects and gives spoken guidance. It combines object detection, text reading and voice interaction to help users understand their surroundings.",
    impact: "Presented as an assistive wearable prototype. The project received Second Prize at InnoGen 2K25 and was exhibited at SRISHTI 2025.",
    technologies: ["Python", "Computer Vision", "Machine Learning", "TensorFlow", "PyTorch", "scikit-learn", "OpenCV", "YOLOv10", "EasyOCR", "Google Speech Recognition", "pyttsx3"],
    code: "https://github.com/Mhdsafiq/blind-people",
    featured: true,
  },
  {
    title: "MemoryCare AI — Customer Support Assistant",
    category: "Generative AI · Agentic Workflows",
    description: "An intelligent ShopEase support assistant that helps customers track orders, check return eligibility, report damaged items and escalate complex issues to human support. It uses customer-isolated short-term and long-term memory.",
    impact: "Built with a MySQL-backed persistence layer for customer records, conversation checkpoints, saved memories and support tickets.",
    technologies: ["Python", "Gemini API", "LangChain", "LangGraph", "MySQL", "SQLAlchemy", "PyMySQL", "Pydantic", "Streamlit", "Pandas"],
    code: "https://github.com/Mhdsafiq/Customer_support_assistant",
    galleryTitle: "MemoryCare AI — Customer Support Assistant",
    galleryDescription: "Screenshots from the customer support chat, admin dashboard, ticket escalation and persistent-memory pages.",
    gallery: CUSTOMER_SUPPORT_GALLERY,
  },
  {
    title: "Private RAG Document Assistant",
    category: "Retrieval-Augmented Generation",
    description: "A privacy-focused document question-answering application. Users add PDFs, retrieve relevant passages and receive answers grounded in their own files, with source filenames and page references.",
    impact: "Runs locally with Ollama and ChromaDB; it does not require a paid cloud LLM API key.",
    technologies: ["Python", "LangChain", "Ollama", "ChromaDB", "PyPDF", "Streamlit"],
    code: "https://github.com/Mhdsafiq/RAG",
    galleryTitle: "Private RAG Document Assistant",
    galleryDescription: "A screenshot of the local RAG application and its Ollama/retrieval configuration.",
    gallery: RAG_GALLERY,
  },
  {
    title: "CodeCrafter AI — Agent-Based Code Generator",
    category: "Generative AI · Multi-Agent Systems",
    description: "A natural-language code generation project that uses a team of AI agents to understand programming problems and produce clean, optimized, executable solutions.",
    impact: "Designed an agent workflow around agents, tasks, tools and prompt engineering for DSA and system-level programming problems.",
    technologies: ["Python", "CrewAI", "Groq", "LLaMA 3.1", "LLM APIs", "Agent-Based Architecture", "Prompt Engineering"],
    code: "https://github.com/Mhdsafiq/code-crafter",
  },
  {
    title: "SmartAgri — AI-Powered Agriculture Platform",
    category: "Applied AI · Agriculture",
    description: "An agriculture-focused platform that helps farmers detect crop diseases, predict yield and receive fertilizer recommendations using machine-learning models.",
    impact: "Serves model functionality through Flask REST APIs with a React.js interface for image-based crop analysis.",
    technologies: ["Python", "TensorFlow", "Flask", "REST APIs", "React.js", "MySQL", "SQLite"],
    code: "https://github.com/Mhdsafiq/smartagri-backend",
    extraCode: "https://github.com/Mhdsafiq/smartagri-frontend",
  },
];

const ADDITIONAL_PROJECTS: Project[] = [
  {
    title: "Sri Mayan Matrimony",
    category: "Additional Project",
    description: "A matrimony platform with profile discovery, matching and user-focused application workflows.",
    impact: "A separate web application project.",
    technologies: ["Web Application"],
    code: "https://github.com/Mhdsafiq/Matrimony",
    live: "https://srimayanmatrimony.com/",
  },
  {
    title: "Saleem Shipping",
    category: "Additional Project",
    description: "A corporate website for a shipping and logistics business.",
    impact: "A separate website project.",
    technologies: ["Website Development"],
    code: "https://github.com/Mhdsafiq/saleem-shipping",
    live: "https://saleemshipping.in/",
  },
];

const EXPERIENCE = [
  {
    role: "Python Full-Stack Development Intern",
    period: "May 2024 – June 2024",
    location: "Madurai, India",
    points: [
      "Completed practical training in Python-based application development.",
      "Worked with frontend-to-backend integration, REST-based architecture and database connectivity.",
    ],
  },
  {
    role: "Angular Framework Intern",
    period: "January 2024 – February 2024",
    location: "Madurai, India",
    points: [
      "Completed structured training in the Angular framework.",
      "Built component-based, responsive frontend modules and practised client-side development.",
    ],
  },
];

const EDUCATION = [
  {
    school: "Sethu Institute of Technology",
    degree: "B.E. Computer Science and Engineering (Artificial Intelligence & Machine Learning)",
    detail: "CGPA: 7.5 / 10 · Madurai, Tamil Nadu",
    period: "2022 – May 2026",
  },
  {
    school: "Alagumalar Matric Hr. Sec. School",
    degree: "Higher Secondary Education (HSC)",
    detail: "79% · Madurai, Tamil Nadu",
    period: "May 2022",
  },
  {
    school: "Alagumalar Matric Hr. Sec. School",
    degree: "Secondary Education (SSLC)",
    detail: "64.5% · Madurai, Tamil Nadu",
    period: "May 2020",
  },
];

const CERTIFICATIONS = [
  "Introduction to Generative AI — Google Cloud (Simplilearn)",
  "Introduction to Prompt Engineering — Simplilearn",
  "Python Fundamentals — Infosys Springboard",
  "Cryptography — Infosys Springboard",
  "Advanced Diploma in Java Programming (ADJP), including C, C++, HTML & CSS — CSC",
  "IoT Certification — 3 Levels",
];

const ACHIEVEMENT_IMAGES = [
  {
    src: wearablePrototype,
    alt: "Assistive wearable prototype with ESP32-CAM camera and ultrasonic sensors",
    title: "Assistive Wearable Prototype",
    detail: "Hardware prototype featuring the ESP32-CAM camera module and ultrasonic sensing components.",
  },
  {
    src: innoGenAward,
    alt: "InnoGen 2K25 Certificate of Excellence showing second prize",
    title: "Second Prize — InnoGen 2K25",
    detail: "Certificate of Excellence for the second prize at Sethu Institute of Technology's intra-college innovation contest, held on 21 January 2025.",
  },
  {
    src: srishtiCertificate,
    alt: "SRISHTI 2025 certificate of participation for the assistive project",
    title: "Project Exhibition — SRISHTI 2025",
    detail: "Certificate for exhibiting the AI assistance project for blinds at Saintgits College of Engineering, Kottayam, on 24–25 February 2025.",
  },
  {
    src: srishtiExhibition,
    alt: "Project team and assistive technology exhibition booth at SRISHTI 2025",
    title: "SRISHTI 2025 Exhibition",
    detail: "The team presenting the Object Detection & Learning Assistant for Blinds at the SRISHTI 2025 project exhibition.",
  },
  {
    src: projectRecognition,
    alt: "Project team during a project presentation and recognition event",
    title: "Project Presentation",
    detail: "A photograph from the team's project presentation and recognition event.",
  },
];

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 22 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mb-12 max-w-3xl">
      <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-primary">{eyebrow}</p>
      <h2 className="font-display text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {subtitle ? <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">{subtitle}</p> : null}
    </div>
  );
}

function Portfolio() {
  const [active, setActive] = useState("home");
  const [galleryOpen, setGalleryOpen] = useState(false);
  const [activeProjectGallery, setActiveProjectGallery] = useState<Project | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)),
      { rootMargin: "-42% 0px -50% 0px" },
    );
    NAV.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!galleryOpen && !activeProjectGallery) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setGalleryOpen(false);
        setActiveProjectGallery(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [galleryOpen, activeProjectGallery]);

  return (
    <main className="relative min-h-screen overflow-x-clip font-sans text-foreground">
      <Nav active={active} />
      <Hero />
      <StackRibbon />
      <About />
      <Skills />
      <Projects onOpenGallery={(project) => {
        if (project.featured) setGalleryOpen(true);
        else setActiveProjectGallery(project);
      }} />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
      <Footer />
      {galleryOpen ? <BlindProjectGallery onClose={() => setGalleryOpen(false)} /> : null}
      {activeProjectGallery ? <ProjectGalleryModal project={activeProjectGallery} onClose={() => setActiveProjectGallery(null)} /> : null}
    </main>
  );
}

function Nav({ active }: { active: string }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-3 z-40 flex justify-center px-3 sm:top-4 sm:px-5">
      <nav className="glass flex w-full max-w-6xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        <a href="#home" className="flex items-center gap-2.5 font-display font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground text-xs font-bold">MS</span>
          <span className="hidden sm:inline">Mohammed Safiq</span>
        </a>
        <ul className="hidden items-center gap-1 lg:flex">
          {NAV.map((item) => (
            <li key={item.id}>
              <a
                href={"#" + item.id}
                className={"rounded-full px-3 py-2 text-sm transition " + (active === item.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground")}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className="hidden rounded-full bg-foreground px-4 py-2 text-sm font-semibold text-background transition hover:opacity-85 lg:inline-flex">
          Contact
        </a>
        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((value) => !value)}
          className="rounded-full border border-white/10 p-2 text-foreground lg:hidden"
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
            {menuOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {menuOpen ? (
        <div className="glass absolute left-3 right-3 top-14 rounded-2xl p-2 lg:hidden">
          {NAV.map((item) => (
            <a key={item.id} href={"#" + item.id} onClick={() => setMenuOpen(false)} className="block rounded-xl px-4 py-3 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground">
              {item.label}
            </a>
          ))}
        </div>
      ) : null}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative isolate flex min-h-[92svh] scroll-mt-20 items-center px-5 pb-16 pt-32 sm:px-8 lg:min-h-screen">
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 top-28 h-80 w-80 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute right-0 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-3xl" />
      </div>
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.12em] text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            AI / ML Engineer · 2026 Graduate
          </div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="font-display text-5xl font-semibold leading-[1.06] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Building useful AI for <span className="text-gradient">real-world problems.</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
          >
            I’m Mohammed Safiq, a B.E. graduate in Artificial Intelligence and Machine Learning. I build Generative AI and agent-based applications, computer-vision systems, and document assistants.
          </motion.p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110">
              Explore my projects <span aria-hidden="true">→</span>
            </a>
            <a href="#contact" className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-foreground transition hover:bg-white/10">
              Get in touch
            </a>
            <a href="https://github.com/Mhdsafiq" target="_blank" rel="noreferrer" className="inline-flex items-center rounded-full border border-white/15 px-5 py-3 text-sm font-semibold text-muted-foreground transition hover:text-foreground">
              GitHub ↗
            </a>
          </div>
          <div className="mt-12 grid max-w-lg grid-cols-3 gap-5 border-t border-white/10 pt-7">
            {[
              { value: "05", label: "AI-focused projects" },
              { value: "02", label: "Internship experiences" },
              { value: "2026", label: "B.E. graduate" },
            ].map((item) => (
              <div key={item.label}>
                <p className="font-display text-2xl font-semibold sm:text-3xl">{item.value}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-4 rounded-[2rem] border border-primary/20" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.7rem] border border-white/10 bg-surface">
            <img src={formalPic} alt="Mohammed Safiq" className="h-full w-full object-cover" loading="eager" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/65 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2">
              <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-white backdrop-blur">Madurai, India</span>
              <span className="rounded-full border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-white backdrop-blur">AI &amp; ML</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StackRibbon() {
  const items = ["Python", "Generative AI", "CrewAI", "Groq LLaMA 3.1", "TensorFlow", "Computer Vision", "OpenCV", "LangChain", "LangGraph", "Flask", "MySQL", "Git & GitHub"];
  return (
    <section aria-label="Technology highlights" className="border-y border-white/10 bg-surface/45 py-5">
      <div className="mx-auto flex max-w-6xl flex-wrap justify-center gap-x-7 gap-y-3 px-5 text-sm font-medium text-muted-foreground">
        {items.map((item) => <span key={item}>{item}</span>)}
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 lg:py-28">
      <Reveal><SectionHeading eyebrow="About me" title="AI, learning, and practical engineering." subtitle="A little about my background and the problems I enjoy working on." /></Reveal>
      <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[0.72fr_1.28fr]">
        <Reveal>
          <div className="mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-3xl border border-white/10 bg-surface">
            <img src={casualPic} alt="Mohammed Safiq" className="h-full w-full object-cover" loading="lazy" />
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="space-y-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            <p>
              I’m a <span className="font-semibold text-foreground">2026 B.E. graduate in Computer Science and Engineering (AI &amp; ML)</span> from Sethu Institute of Technology. I enjoy building practical software and applying AI to real-world problems.
            </p>
            <p>
              My hands-on work includes Generative AI and LLM-powered applications, multi-agent workflows using CrewAI and Groq, computer vision, and deep-learning model integration through Flask and TensorFlow REST APIs.
            </p>
            <p>
              I’m particularly interested in assistive technology, intelligent automation, customer-support applications, and retrieval-augmented generation.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
              {[
                ["Degree", "B.E. AI & ML"],
                ["Graduated", "May 2026"],
                ["CGPA", "7.5 / 10"],
                ["Location", "Madurai, India"],
                ["Focus", "AI / ML"],
                ["Email", "Available below"],
              ].map(([label, value]) => (
                <div key={label} className="rounded-xl border border-white/10 bg-surface/60 p-4">
                  <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{label}</p>
                  <p className="mt-1 text-sm font-semibold text-foreground">{value}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24">
      <Reveal><SectionHeading eyebrow="Technical skills" title="Tools and technologies." subtitle="A focused overview of the languages, AI/ML concepts, frameworks and tools listed in my resume." /></Reveal>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {SKILLS.map((skill, index) => (
          <Reveal key={skill.group} delay={index * 0.04}>
            <article className="h-full rounded-2xl border border-white/10 bg-surface/60 p-6 transition hover:border-primary/35 hover:bg-surface">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary/12 text-xs font-bold text-primary">0{index + 1}</span>
                <h3 className="font-display text-lg font-semibold">{skill.group}</h3>
              </div>
              <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{skill.description}</p>
              <div className="flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span key={item} className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-foreground/90">{item}</span>
                ))}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index, onOpenGallery }: { project: Project; index: number; onOpenGallery?: () => void }) {
  return (
    <Reveal delay={(index % 2) * 0.05}>
      <article className="group flex h-full flex-col rounded-2xl border border-white/10 bg-surface/60 p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/35 hover:bg-surface">
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary">{project.category}</span>
          <span className="font-mono text-xs text-muted-foreground">0{index + 1}</span>
        </div>
        <h3 className="font-display text-xl font-semibold leading-snug">{project.title}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <div className="mt-4 rounded-xl border border-white/8 bg-white/[0.025] p-3">
          <p className="text-xs leading-relaxed text-foreground/80">{project.impact}</p>
        </div>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.technologies.map((technology) => (
            <span key={technology} className="rounded-md bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-muted-foreground">{technology}</span>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-4 border-t border-white/10 pt-5 mt-6">
          <a href={project.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground transition hover:text-primary">Source code ↗</a>
          {project.extraCode ? <a href={project.extraCode} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition hover:text-primary">Frontend ↗</a> : null}
          {project.live ? <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted-foreground transition hover:text-primary">Live site ↗</a> : null}
          {(project.featured || project.gallery) && onOpenGallery ? (
            <button type="button" onClick={onOpenGallery} className="ml-auto rounded-full bg-primary px-4 py-2 text-xs font-semibold text-primary-foreground transition hover:brightness-110">
              {project.featured ? "View achievements & photos" : `View screenshots (${project.gallery?.length ?? 0})`}
            </button>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}

function Projects({ onOpenGallery }: { onOpenGallery: (project: Project) => void }) {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24">
      <Reveal><SectionHeading eyebrow="Selected work" title="Projects I have built." subtitle="My main AI/ML and Generative AI projects, followed by two additional website projects." /></Reveal>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {FEATURED_PROJECTS.map((project, index) => (
          <ProjectCard
            key={project.title}
            project={project}
            index={index}
            onOpenGallery={project.featured || project.gallery ? () => onOpenGallery(project) : undefined}
          />
        ))}
      </div>
      <div className="mt-16 border-t border-white/10 pt-10">
        <div className="mb-7">
          <h3 className="font-display text-2xl font-semibold">Additional projects</h3>
          <p className="mt-2 text-sm text-muted-foreground">Other website work retained in the portfolio.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {ADDITIONAL_PROJECTS.map((project, index) => <ProjectCard key={project.title} project={project} index={index + FEATURED_PROJECTS.length} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectGalleryModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const images = project.gallery ?? [];
  const title = project.galleryTitle ?? project.title;
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/80 p-3 py-8 backdrop-blur-sm sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="project-gallery-title" className="relative w-full max-w-6xl rounded-3xl border border-white/10 bg-surface p-5 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Project screenshots</p>
            <h2 id="project-gallery-title" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">{title}</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">{project.galleryDescription}</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close project screenshots" className="shrink-0 rounded-full border border-white/15 px-3 py-2 text-sm text-muted-foreground hover:text-foreground">Close ✕</button>
        </div>
        <div className={`grid grid-cols-1 gap-5 py-6 ${images.length > 1 ? "md:grid-cols-2" : ""}`}>
          {images.map((image) => (
            <figure key={image.title} className="overflow-hidden rounded-2xl border border-white/10 bg-background/50">
              <div className="flex min-h-48 items-center justify-center bg-black/20 p-2">
                <img src={image.src} alt={image.alt} className="max-h-[620px] w-full rounded-lg object-contain" loading="lazy" />
              </div>
              <figcaption className="p-4">
                <h3 className="text-sm font-semibold text-foreground">{image.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{image.detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        {project.code ? (
          <div className="border-t border-white/10 pt-6">
            <a href={project.code} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110">View source code ↗</a>
          </div>
        ) : null}
      </section>
    </div>
  );
}

function BlindProjectGallery({ onClose }: { onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center overflow-y-auto bg-black/80 p-3 py-8 backdrop-blur-sm sm:p-6" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="blind-gallery-title" className="relative w-full max-w-6xl rounded-3xl border border-white/10 bg-surface p-5 shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-5 border-b border-white/10 pb-6">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Project showcase</p>
            <h2 id="blind-gallery-title" className="mt-2 font-display text-2xl font-semibold sm:text-3xl">Object Detection &amp; Learning Assistant for Visually Impaired People</h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted-foreground">A real-time assistive system with object detection, text reading, voice commands and spoken feedback. The gallery below documents the awards, exhibition and hardware prototype.</p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close project gallery" className="shrink-0 rounded-full border border-white/15 px-3 py-2 text-sm text-muted-foreground hover:text-foreground">Close ✕</button>
        </div>
        <div className="grid grid-cols-1 gap-4 py-6 md:grid-cols-2">
          {ACHIEVEMENT_IMAGES.map((image) => (
            <figure key={image.title} className="overflow-hidden rounded-2xl border border-white/10 bg-background/50">
              <div className="flex min-h-56 items-center justify-center bg-black/20">
                <img src={image.src} alt={image.alt} className="max-h-[520px] w-full object-contain" loading="lazy" />
              </div>
              <figcaption className="p-4">
                <h3 className="text-sm font-semibold text-foreground">{image.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{image.detail}</p>
              </figcaption>
            </figure>
          ))}
        </div>
        <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <h3 className="font-display text-lg font-semibold">Recognitions and participation</h3>
            <ul className="mt-3 space-y-2 text-sm leading-relaxed text-muted-foreground">
              <li><span className="font-semibold text-foreground">Second Prize — InnoGen 2K25:</span> Sethu Institute of Technology, 21 January 2025.</li>
              <li><span className="font-semibold text-foreground">Project exhibition — SRISHTI 2025:</span> Saintgits College of Engineering (Autonomous), Kottayam, 24–25 February 2025.</li>
              <li><span className="font-semibold text-foreground">Prototype showcase:</span> Camera and ultrasonic sensing hardware built for the assistive wearable concept.</li>
            </ul>
          </div>
          <a href="https://github.com/Mhdsafiq/blind-people" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110">View source code ↗</a>
        </div>
      </section>
    </div>
  );
}

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8">
      <Reveal><SectionHeading eyebrow="Experience" title="Internship experience." /></Reveal>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {EXPERIENCE.map((item) => (
          <Reveal key={item.role}>
            <article className="h-full rounded-2xl border border-white/10 bg-surface/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">{item.period}</p>
              <h3 className="mt-3 font-display text-xl font-semibold">{item.role}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.location}</p>
              <ul className="mt-5 space-y-2 text-sm leading-relaxed text-muted-foreground">
                {item.points.map((point) => <li key={point} className="flex gap-2"><span className="text-primary">•</span><span>{point}</span></li>)}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8">
      <Reveal><SectionHeading eyebrow="Education" title="Academic background." /></Reveal>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {EDUCATION.map((item) => (
          <Reveal key={item.school + item.period}>
            <article className="h-full rounded-2xl border border-white/10 bg-surface/60 p-6">
              <p className="text-xs font-semibold uppercase tracking-widest text-primary">{item.period}</p>
              <h3 className="mt-3 font-display text-lg font-semibold">{item.school}</h3>
              <p className="mt-3 text-sm leading-relaxed text-foreground/90">{item.degree}</p>
              <p className="mt-2 text-sm text-muted-foreground">{item.detail}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Certifications() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
      <Reveal><SectionHeading eyebrow="Certifications" title="Continuous learning." /></Reveal>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {CERTIFICATIONS.map((certificate) => (
          <Reveal key={certificate}>
            <div className="flex h-full items-start gap-3 rounded-xl border border-white/10 bg-surface/50 p-4">
              <span className="mt-0.5 text-primary">✓</span>
              <p className="text-sm leading-relaxed text-foreground/90">{certificate}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-5 py-20 sm:px-8 lg:py-24">
      <Reveal>
        <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-surface via-surface-elev to-surface p-7 sm:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-primary">Contact</p>
              <h2 className="mt-3 font-display text-3xl font-semibold leading-tight sm:text-4xl">Let’s build something meaningful with AI.</h2>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted-foreground">I’m interested in AI Engineer, Machine Learning, Generative AI and related opportunities. Feel free to reach out.</p>
              <a href="mailto:mhdsafiq2430@gmail.com" className="mt-7 inline-flex rounded-full bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition hover:brightness-110">Email me ↗</a>
            </div>
            <div className="space-y-3">
              {[
                { label: "Email", value: "mhdsafiq2430@gmail.com", href: "mailto:mhdsafiq2430@gmail.com" },
                { label: "GitHub", value: "github.com/Mhdsafiq", href: "https://github.com/Mhdsafiq" },
                { label: "LinkedIn", value: "linkedin.com/in/mhdsafiq", href: "https://linkedin.com/in/mhdsafiq" },
                { label: "Portfolio", value: "safiq.netlify.app", href: "https://safiq.netlify.app" },
              ].map((link) => (
                <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined} className="flex items-center justify-between rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 transition hover:border-primary/35">
                  <span><span className="block text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">{link.label}</span><span className="mt-1 block text-sm text-foreground">{link.value}</span></span>
                  <span className="text-muted-foreground">↗</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
        <span>© {new Date().getFullYear()} Mohammed Safiq</span>
        <div className="flex gap-5"><a href="https://github.com/Mhdsafiq" target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a><a href="https://linkedin.com/in/mhdsafiq" target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a><a href="mailto:mhdsafiq2430@gmail.com" className="hover:text-foreground">Email</a></div>
      </div>
    </footer>
  );
}
