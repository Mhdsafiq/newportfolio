import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useSpring, useTransform, useInView } from "motion/react";
import { useEffect, useRef, useState } from "react";
import formalPic from "@/assets/safiq-formal.png";
import casualPic from "@/assets/safiq-casual.jpg";

export const Route = createFileRoute("/")({
  component: Portfolio,
});

/* ---------------- Data ---------------- */

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

const SKILLS: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "JavaScript", "TypeScript", "C", "C++"] },
  { group: "Backend", items: ["Spring Boot", "Spring Security", "Spring Data JPA", "Node.js", "Express.js", "Flask", "REST APIs", "JWT", "Kafka", "Redis"] },
  { group: "Frontend", items: ["React 19", "Angular", "Vite", "Tailwind CSS", "HTML5", "CSS3"] },
  { group: "Databases", items: ["MySQL", "PostgreSQL", "SQLite", "Supabase"] },
  { group: "AI / ML", items: ["Generative AI", "LLMs", "Prompt Engineering", "Computer Vision", "TensorFlow", "OpenCV"] },
  { group: "Tools", items: ["Git & GitHub", "Maven", "Eclipse", "VS Code", "Android Studio", "Figma"] },
];

type Project = {
  title: string;
  blurb: string;
  tech: string[];
  live?: string;
  code?: string;
  tag: string;
  accent: string;
};

const PROJECTS: Project[] = [
  {
    title: "Sri Mayan Matrimony",
    blurb: "Full-stack matrimony platform with 11 REST modules — auth, profiles, matching, chat, favourites, notifications, and an admin panel.",
    tech: ["Node.js", "Express", "PostgreSQL", "React 19", "JWT", "Multer"],
    live: "https://srimayanmatrimony.com/",
    code: "https://github.com/Mhdsafiq/Matrimony",
    tag: "Full-Stack",
    accent: "from-rose-400/40 to-amber-300/30",
  },
  {
    title: "Saleem Shipping",
    blurb: "Corporate logistics site — service pages, tracking-style flows, and a polished conversion-focused UI.",
    tech: ["React", "Vite", "Tailwind", "Node"],
    live: "https://saleemshipping.in/",
    tag: "Client Work",
    accent: "from-sky-400/40 to-indigo-400/30",
  },
  {
    title: "Certifi-Verify",
    blurb: "Certificate verification portal with credential lookup and shareable result pages.",
    tech: ["React", "Node.js", "REST APIs"],
    live: "https://certifi-verify.netlify.app/",
    tag: "Product",
    accent: "from-emerald-400/40 to-teal-300/30",
  },
  {
    title: "Sri Mangalam",
    blurb: "Elegant business site with rich content sections, custom typography, and responsive motion.",
    tech: ["React", "Vite", "Tailwind"],
    live: "https://sri-mangalam.netlify.app/",
    tag: "Client Work",
    accent: "from-fuchsia-400/40 to-rose-300/30",
  },
  {
    title: "Smaart Agri",
    blurb: "Agri-tech landing with product storytelling, service breakdown, and lead-capture flows.",
    tech: ["React", "Tailwind", "Framer Motion"],
    live: "https://smaart-agri.netlify.app/",
    tag: "Landing",
    accent: "from-lime-400/40 to-emerald-300/30",
  },
  {
    title: "Skynow Holidays",
    blurb: "Travel agency site — destinations, itineraries, and inquiry funnels with cinematic visuals.",
    tech: ["React", "Vite", "Tailwind"],
    live: "https://skynowholidays.netlify.app/",
    tag: "Client Work",
    accent: "from-cyan-400/40 to-blue-400/30",
  },
  {
    title: "Object Detection for Visually Impaired",
    blurb: "Real-time computer-vision system that identifies and audibly announces nearby objects to assist visually impaired users.",
    tech: ["Python", "OpenCV", "TensorFlow", "TTS"],
    code: "https://github.com/Mhdsafiq/blind-people",
    tag: "AI / ML",
    accent: "from-amber-400/40 to-orange-400/30",
  },
  {
    title: "Spring Boot Microservices",
    blurb: "Layered microservices backend — API, service, repository, and data layers with Spring Security & JPA.",
    tech: ["Java", "Spring Boot", "MySQL", "Maven", "JPA"],
    code: "https://github.com/Mhdsafiq/microservice",
    tag: "Backend",
    accent: "from-orange-400/40 to-red-400/30",
  },
];

const EXPERIENCE = [
  {
    role: "Python Full-Stack Development Intern",
    org: "Madurai, India",
    period: "May 2024 – Jun 2024",
    points: [
      "Hands-on full-stack training with Python covering frontend–backend integration.",
      "Built database connectivity, REST architecture, and end-to-end workflows.",
    ],
  },
  {
    role: "Angular Framework Intern",
    org: "Madurai, India",
    period: "Jan 2024 – Feb 2024",
    points: [
      "Component-based frontend architecture using Angular.",
      "Shipped responsive UI modules with modern client-side patterns.",
    ],
  },
];

const EDUCATION = [
  {
    school: "Sethu Institute of Technology",
    degree: "B.E. — Artificial Intelligence and Machine Learning",
    detail: "CGPA 7.5 / 10 · Madurai, Tamil Nadu",
    period: "Expected Apr 2027",
  },
  {
    school: "Alagumalar Matric Hr. Sec. School",
    degree: "Higher Secondary (HSC)",
    detail: "79% · Madurai, Tamil Nadu",
    period: "May 2022",
  },
  {
    school: "Alagumalar Matric Hr. Sec. School",
    degree: "SSLC",
    detail: "64.5% · Madurai, Tamil Nadu",
    period: "May 2020",
  },
];

const CERTS = [
  "Introduction to Generative AI — Google Cloud (Simplilearn SkillUp)",
  "Programming Fundamentals Using Python — Infosys Springboard",
  "Programming with Java — CSC",
  "C, C++ Programming — CSC",
  "HTML & CSS — CSC",
  "IoT Certification — 3 Levels",
];

/* ---------------- Small helpers ---------------- */

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeader({ eyebrow, title, sub }: { eyebrow: string; title: string; sub?: string }) {
  return (
    <div className="mb-14 max-w-2xl">
      <div className="mb-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-primary">
        <span className="h-px w-8 bg-primary/60" /> {eyebrow}
      </div>
      <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl">
        {title}
      </h2>
      {sub ? <p className="mt-4 text-muted-foreground">{sub}</p> : null}
    </div>
  );
}

/* ---------------- Page ---------------- */

function Portfolio() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 20, mass: 0.2 });
  const [active, setActive] = useState("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting && setActive(e.target.id));
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach((n) => {
      const el = document.getElementById(n.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <main className="relative min-h-screen overflow-x-clip font-sans text-foreground">
      {/* scroll progress */}
      <motion.div
        style={{ scaleX: progress, transformOrigin: "0% 50%" }}
        className="fixed inset-x-0 top-0 z-50 h-[2px] bg-gradient-to-r from-primary via-accent to-primary"
      />

      <Nav active={active} />

      <Hero />
      <Marquee />
      <About />
      <Skills />
      <Projects />
      <Experience />
      <Education />
      <Certifications />
      <Contact />
      <Footer />

      {/* WhatsApp Floating Icon */}
      <a
        href="https://wa.me/919942277523"
        target="_blank"
        rel="noreferrer"
        className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-110 hover:shadow-xl"
        aria-label="Chat on WhatsApp"
      >
        <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.663-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </main>
  );
}

/* ---------------- Nav ---------------- */

function Nav({ active }: { active: string }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-4 z-40 flex justify-center px-4">
      <nav className="glass flex w-full max-w-5xl items-center justify-between rounded-full px-4 py-2.5 sm:px-6">
        <a href="#home" className="flex items-center gap-2 font-display font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-primary text-primary-foreground font-mono text-sm">MS</span>
          <span className="hidden sm:inline">Mohammed Safiq</span>
        </a>
        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a
                href={`#${n.id}`}
                className={`relative rounded-full px-3.5 py-1.5 text-sm transition-colors ${
                  active === n.id ? "text-primary-foreground" : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {active === n.id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-primary"
                    transition={{ type: "spring", stiffness: 400, damping: 32 }}
                  />
                )}
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="hidden rounded-full bg-foreground/95 px-4 py-1.5 text-sm font-medium text-background transition hover:bg-foreground md:inline-block"
        >
          Hire me
        </a>
        <button
          aria-label="Menu"
          onClick={() => setOpen((v) => !v)}
          className="md:hidden rounded-full p-2 text-foreground/80 hover:bg-white/5"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>
      {open && (
        <div className="glass absolute left-4 right-4 top-16 rounded-2xl p-2 md:hidden">
          {NAV.map((n) => (
            <a
              key={n.id}
              href={`#${n.id}`}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-2.5 text-sm text-muted-foreground hover:bg-white/5 hover:text-foreground"
            >
              {n.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}

/* ---------------- Hero ---------------- */

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  return (
    <section id="home" ref={ref} className="relative isolate flex min-h-[100svh] items-center px-6 pt-32 pb-20">
      {/* orbital glow */}
      <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute left-1/2 top-1/2 h-[720px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-3xl animate-float-slow" />
        <div className="absolute right-[10%] top-[15%] h-64 w-64 rounded-full bg-accent/20 blur-3xl" />
      </div>

      <motion.div style={{ opacity }} className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
            </span>
            Available for full-time roles · 2026
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-5xl font-semibold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl"
          >
            Building <span className="text-gradient">production-grade</span> software from backend to AI.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-6 max-w-xl text-lg text-muted-foreground"
          >
            I'm <span className="text-foreground">Mohammed Safiq</span> — a software engineer focused on Java/Spring Boot,
            Node.js, React, and applied AI/ML. I ship full-stack systems, microservice backends, and computer-vision products.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a href="#projects" className="group inline-flex items-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:brightness-110">
              See my work
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover:translate-x-0.5">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </a>
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-foreground transition hover:bg-white/10">
              Contact
            </a>
            <a href="https://github.com/Mhdsafiq" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-5 py-3 text-sm font-medium text-foreground transition hover:bg-white/10">
              GitHub ↗
            </a>
          </motion.div>

          <div className="mt-12 grid grid-cols-3 gap-6 border-t border-white/10 pt-8 sm:max-w-md">
            {[
              { k: "8+", v: "Live projects" },
              { k: "11", v: "REST modules shipped" },
              { k: "6+", v: "Tech stacks" },
            ].map((s) => (
              <div key={s.v}>
                <div className="font-display text-2xl font-semibold text-foreground sm:text-3xl">{s.k}</div>
                <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">{s.v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Portrait */}
        <div className="relative mx-auto w-full max-w-md">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/10 bg-surface"
          >
            <img
              src={formalPic}
              alt="Mohammed Safiq — formal portrait"
              className="h-full w-full object-cover"
              loading="eager"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/60 via-transparent to-transparent" />
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
              <div className="glass rounded-full px-3 py-1.5 text-xs font-mono">Madurai · India</div>
              <div className="glass rounded-full px-3 py-1.5 text-xs font-mono">B.E. AI & ML</div>
            </div>
          </motion.div>

          {/* orbit tech chips */}
          <div className="pointer-events-none absolute inset-0 hidden lg:block">
            {["Java", "React", "Spring", "Python"].map((t, i) => (
              <div
                key={t}
                style={{
                  ["--r" as string]: "220px",
                  animation: `orbit 26s linear infinite`,
                  animationDelay: `${-i * 6.5}s`,
                }}
                className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] tracking-wide text-muted-foreground backdrop-blur"
              >
                {t}
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}

/* ---------------- Marquee of stacks ---------------- */

function Marquee() {
  const items = ["Java", "Spring Boot", "Node.js", "React 19", "PostgreSQL", "TypeScript", "TensorFlow", "OpenCV", "Kafka", "Redis", "MySQL", "Docker", "Vite", "Tailwind"];
  const doubled = [...items, ...items];
  return (
    <section aria-hidden className="relative border-y border-white/10 bg-surface/40 py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-background to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-background to-transparent" />
      <div className="flex w-max animate-marquee gap-10 px-6 font-mono text-sm text-muted-foreground">
        {doubled.map((t, i) => (
          <span key={i} className="flex items-center gap-10">
            {t}
            <span className="h-1 w-1 rounded-full bg-primary/60" />
          </span>
        ))}
      </div>
    </section>
  );
}

/* ---------------- About ---------------- */

function About() {
  return (
    <section id="about" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <Reveal>
        <SectionHeader
          eyebrow="About"
          title="Engineer by craft, builder by habit."
          sub="I care about clean architecture, developer experience, and shipping things that actually feel good to use."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_1.2fr] lg:items-center">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2rem] border border-white/10">
            <img src={casualPic} alt="Mohammed Safiq — casual" className="h-full w-full object-cover" loading="lazy" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="space-y-6 text-lg leading-relaxed text-muted-foreground">
            <p>
              I'm an <span className="text-foreground">AI &amp; Machine Learning undergrad</span> at Sethu Institute of Technology, with production-style
              experience across <span className="text-foreground">Java / Spring Boot</span>, <span className="text-foreground">Node.js / Express</span>, and
              <span className="text-foreground"> Python / Flask</span>.
            </p>
            <p>
              I've shipped a full-stack matrimony platform with 11 REST modules, a Spring Boot microservices backend, a computer-vision
              accessibility system, and multiple client sites currently live on the web.
            </p>
            <p>
              My focus: <span className="text-foreground">scalable APIs, JWT-secured auth, relational data models</span>, and modern React frontends —
              tied together with attention to motion, hierarchy, and craft.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4 sm:grid-cols-3">
              {[
                ["Location", "Madurai, IN"],
                ["Focus", "Backend + AI"],
                ["Degree", "B.E. AI & ML"],
                ["Grad", "Apr 2027"],
                ["CGPA", "7.5 / 10"],
                ["Status", "Open to roles"],
              ].map(([k, v]) => (
                <div key={k} className="glass rounded-2xl p-4">
                  <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{k}</div>
                  <div className="mt-1 text-sm font-medium text-foreground">{v}</div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------- Skills ---------------- */

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <Reveal>
        <SectionHeader eyebrow="Toolkit" title="Skills & stack." sub="The tools I reach for when shipping real systems." />
      </Reveal>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {SKILLS.map((s, i) => (
          <Reveal key={s.group} delay={i * 0.05}>
            <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-surface/60 p-6 transition hover:border-primary/40 hover:bg-surface">
              <div className="absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-accent/0 opacity-0 blur transition-opacity group-hover:opacity-100" />
              <div className="mb-4 flex items-center justify-between">
                <h3 className="font-display text-lg font-semibold">{s.group}</h3>
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {s.items.map((it) => (
                  <span key={it} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-foreground/85">
                    {it}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Projects ---------------- */

function Projects() {
  return (
    <section id="projects" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <Reveal>
        <SectionHeader
          eyebrow="Selected work"
          title="Projects that shipped."
          sub="Live products, client sites, and engineering-heavy builds."
        />
      </Reveal>

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {PROJECTS.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-surface/60 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-primary/40">
              <div className={`pointer-events-none absolute -inset-1 -z-10 rounded-3xl bg-gradient-to-br ${p.accent} opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100`} />
              <div className="mb-6 flex items-start justify-between">
                <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {p.tag}
                </span>
                <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
              </div>

              <h3 className="font-display text-2xl font-semibold tracking-tight">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.blurb}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {p.tech.map((t) => (
                  <span key={t} className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-[11px] text-foreground/80">
                    {t}
                  </span>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 border-t border-white/10 pt-5">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer" className="group/link inline-flex items-center gap-1.5 text-sm font-medium text-foreground transition hover:text-primary">
                    Live
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="transition-transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </a>
                )}
                {p.code && (
                  <a href={p.code} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition hover:text-foreground">
                    Code
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M9 19c-4.3 1.4-4.3-2.5-6-3m12 5v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
                    </svg>
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Experience ---------------- */

function Experience() {
  return (
    <section id="experience" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <Reveal>
        <SectionHeader eyebrow="Experience" title="Where I've worked & learned." />
      </Reveal>

      <div className="relative">
        <div className="absolute left-3 top-2 bottom-2 w-px bg-gradient-to-b from-primary/60 via-white/10 to-transparent md:left-1/2" />
        <div className="space-y-10">
          {EXPERIENCE.map((e, i) => (
            <Reveal key={e.role} delay={i * 0.05}>
              <div className={`relative grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-16 ${i % 2 ? "md:[&>*:first-child]:col-start-2" : ""}`}>
                <div className="pl-10 md:pl-0">
                  <div className="absolute left-1.5 top-2 h-4 w-4 rounded-full border-2 border-primary bg-background md:left-1/2 md:-translate-x-1/2" />
                  <div className={`glass rounded-2xl p-6 ${i % 2 ? "md:mr-8" : "md:ml-8"}`}>
                    <div className="mb-2 font-mono text-xs uppercase tracking-widest text-primary">{e.period}</div>
                    <h3 className="font-display text-xl font-semibold">{e.role}</h3>
                    <div className="mt-1 text-sm text-muted-foreground">{e.org}</div>
                    <ul className="mt-4 space-y-2 text-sm text-muted-foreground">
                      {e.points.map((p) => (
                        <li key={p} className="flex gap-2">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary" /> {p}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <div />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Education ---------------- */

function Education() {
  return (
    <section id="education" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <Reveal>
        <SectionHeader eyebrow="Education" title="Academic foundation." />
      </Reveal>
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {EDUCATION.map((e, i) => (
          <Reveal key={e.school + i} delay={i * 0.06}>
            <div className="h-full rounded-2xl border border-white/10 bg-surface/60 p-6 transition hover:border-primary/40">
              <div className="mb-3 font-mono text-xs uppercase tracking-widest text-primary">{e.period}</div>
              <h3 className="font-display text-lg font-semibold">{e.school}</h3>
              <div className="mt-2 text-sm text-foreground/85">{e.degree}</div>
              <div className="mt-1 text-sm text-muted-foreground">{e.detail}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Certifications ---------------- */

function Certifications() {
  return (
    <section className="mx-auto max-w-6xl scroll-mt-24 px-6 py-16">
      <Reveal>
        <SectionHeader eyebrow="Certifications" title="Continuous learning." />
      </Reveal>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {CERTS.map((c, i) => (
          <Reveal key={c} delay={i * 0.04}>
            <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-surface/60 p-4">
              <div className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/15 text-primary">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M5 12l5 5L20 7" />
                </svg>
              </div>
              <p className="text-sm text-foreground/90">{c}</p>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Contact ---------------- */

function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 px-6 py-28">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-surface via-surface-elev to-surface p-10 sm:p-16">
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl" />
          <div className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full bg-accent/20 blur-3xl" />

          <div className="relative grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-center">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.2em] text-primary">
                <span className="h-px w-8 bg-primary/60" /> Let's build
              </div>
              <h2 className="font-display text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
                Have a role or a project in mind?
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground">
                I'm open to <span className="text-foreground">Software Engineer</span> roles and freelance builds — backend-heavy,
                full-stack, or AI/ML. Fastest reply is via email.
              </p>
              <div className="mt-8">
                <form
                  className="space-y-4"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const fd = new FormData(e.currentTarget);
                    const name = fd.get("name");
                    const message = fd.get("message");
                    window.location.href = `mailto:mhdsafiq2430@gmail.com?subject=Portfolio Contact from ${name}&body=${message}`;
                  }}
                >
                  <input
                    name="name"
                    placeholder="Your Name"
                    required
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                  <textarea
                    name="message"
                    placeholder="Your Message"
                    required
                    rows={4}
                    className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground transition hover:brightness-110"
                  >
                    Let's Connect
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M13 5l7 7-7 7" />
                    </svg>
                  </button>
                </form>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { label: "LinkedIn", value: "linkedin.com/in/mhdsafiq", href: "https://linkedin.com/in/mhdsafiq" },
                { label: "GitHub", value: "github.com/Mhdsafiq", href: "https://github.com/Mhdsafiq" },
                { label: "Instagram", value: "__inno.kid__", href: "https://instagram.com/__inno.kid__" },
                { label: "Portfolio", value: "safiq.netlify.app", href: "https://safiq.netlify.app" },
                { label: "Location", value: "Madurai, Tamil Nadu, India" },
              ].map((r) =>
                r.href ? (
                  <a
                    key={r.label}
                    href={r.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4 transition hover:border-primary/40 hover:bg-white/[0.06]"
                  >
                    <div>
                      <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{r.label}</div>
                      <div className="mt-0.5 text-sm text-foreground">{r.value}</div>
                    </div>
                    <span className="text-muted-foreground transition group-hover:text-primary group-hover:translate-x-0.5">↗</span>
                  </a>
                ) : (
                  <div key={r.label} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-muted-foreground">{r.label}</div>
                    <div className="mt-0.5 text-sm text-foreground">{r.value}</div>
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* ---------------- Footer ---------------- */

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-sm text-muted-foreground sm:flex-row">
        <div className="font-mono">© {new Date().getFullYear()} Mohammed Safiq. Built with care.</div>
        <div className="flex items-center gap-5">
          <a href="https://github.com/Mhdsafiq" target="_blank" rel="noreferrer" className="hover:text-foreground">GitHub</a>
          <a href="https://linkedin.com/in/mhdsafiq" target="_blank" rel="noreferrer" className="hover:text-foreground">LinkedIn</a>
          <a href="https://instagram.com/__inno.kid__" target="_blank" rel="noreferrer" className="hover:text-foreground">Instagram</a>
          <a href="mailto:mhdsafiq2430@gmail.com" className="hover:text-foreground">Email</a>
        </div>
      </div>
    </footer>
  );
}
