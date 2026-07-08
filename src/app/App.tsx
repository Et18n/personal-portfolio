import { useState, useEffect, useRef, ReactNode } from "react";
import {
  Mail,
  Github,
  Linkedin,
  MapPin,
  ExternalLink,
  Menu,
  X,
  ArrowRight,
  Send,
  CheckCircle2,
} from "lucide-react";

// ─── Data ────────────────────────────────────────────────────────────────────

const skills = [
  { name: "HTML5", color: "#e34f26", category: "Markup" },
  { name: "CSS3", color: "#1572b6", category: "Styling" },
  { name: "JavaScript", color: "#f7df1e", category: "Language" },
  { name: "TypeScript", color: "#3178c6", category: "Language" },
  { name: "React", color: "#61dafb", category: "Framework" },
  { name: "Next.js", color: "#000000", category: "Framework" },
  { name: "Tailwind CSS", color: "#06b6d4", category: "Styling" },
  { name: "Node.js", color: "#339933", category: "Runtime" },
  { name: "Python", color: "#3776ab", category: "Language" },
  { name: "Java", color: "#007396", category: "Language" },
  { name: "SQL", color: "#336791", category: "Database" },
  { name: "Git", color: "#f05032", category: "Tool" },
  { name: "GitHub", color: "#24292f", category: "Tool" },
];

const projects = [
  {
    title: "Banking Web Application",
    description:
      "A full-featured banking platform with secure JWT authentication, account management dashboard, transaction history, fund transfers, and a fully responsive UI across all screen sizes.",
    tech: ["React", "Node.js", "SQL", "Tailwind CSS"],
    emoji: "🏦",
    accentColor: "#2563eb",
    accentBg: "#eff6ff",
  },
  {
    title: "Task Tracker",
    description:
      "A productivity application for organizing daily tasks with category filtering, priority levels, due-date reminders, and a drag-and-drop Kanban board for visual task management.",
    tech: ["TypeScript", "React", "Local Storage", "CSS3"],
    emoji: "✅",
    accentColor: "#059669",
    accentBg: "#ecfdf5",
  },
  {
    title: "Movie Search App",
    description:
      "A dynamic web application that queries the OMDB public API in real time, enabling users to search, filter by genre and year, and explore detailed cast and rating information.",
    tech: ["JavaScript", "React", "REST API", "CSS3"],
    emoji: "🎬",
    accentColor: "#7c3aed",
    accentBg: "#f5f3ff",
  },
];

const contactItems = [
  {
    icon: <Mail size={18} />,
    label: "Email",
    value: "ethanferrao04@gmail.com",
    href: "mailto:ethanferrao04@gmail.com",
  },
  {
    icon: <Github size={18} />,
    label: "GitHub",
    value: "github.com/Et18n",
    href: "#",
  },
  {
    icon: <Linkedin size={18} />,
    label: "LinkedIn",
    value: "linkedin.com/in/ethan-ferrao-228739257",
    href: "#",
  },
  {
    icon: <MapPin size={18} />,
    label: "Location",
    value: "Mumbai, India",
    href: null,
  },
];

const navLinks = ["About", "Skills", "Projects", "Contact"];

// ─── Hooks ───────────────────────────────────────────────────────────────────

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

// ─── Shared components ───────────────────────────────────────────────────────

function SectionHeader({ label, title }: { label: string; title: string }) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
    >
      <p className="text-xs font-mono font-medium text-primary uppercase tracking-[0.2em] mb-3">
        {label}
      </p>
      <h2 className="font-display text-4xl font-bold text-foreground leading-tight">
        {title}
      </h2>
    </div>
  );
}

// ─── Hero Illustration ────────────────────────────────────────────────────────

function CodeWindow() {
  return (
    <div className="relative w-full max-w-md mx-auto">
      {/* Glow */}
      <div className="absolute inset-0 bg-primary/10 rounded-3xl blur-3xl scale-110" />

      <div className="relative bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden">
        {/* Title bar */}
        <div className="flex items-center gap-2 px-5 py-3.5 bg-slate-800/80 border-b border-slate-700/60">
          <span className="w-3 h-3 rounded-full bg-red-400/90" />
          <span className="w-3 h-3 rounded-full bg-amber-400/90" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/90" />
          <span className="ml-3 text-slate-500 text-xs font-mono tracking-wide">
            portfolio.tsx
          </span>
        </div>

        {/* Code body */}
        <div className="p-6 font-mono text-sm leading-7 overflow-hidden">
          <div className="flex gap-5">
            {/* Line numbers */}
            <div className="flex flex-col text-slate-600 select-none text-right">
              {Array.from({ length: 13 }, (_, i) => (
                <span key={i}>{i + 1}</span>
              ))}
            </div>

            {/* Code */}
            <div className="flex flex-col min-w-0">
              <span>
                <span className="text-purple-400">const</span>{" "}
                <span className="text-blue-300">developer</span>{" "}
                <span className="text-slate-300">= {"{"}</span>
              </span>
              <span className="pl-5">
                <span className="text-teal-400">name</span>
                <span className="text-slate-400">:</span>{" "}
                <span className="text-amber-300">&quot;Ethan&quot;</span>
                <span className="text-slate-400">,</span>
              </span>
              <span className="pl-5">
                <span className="text-teal-400">role</span>
                <span className="text-slate-400">:</span>{" "}
                <span className="text-amber-300">
                  &quot;Full-Stack Dev&quot;
                </span>
                <span className="text-slate-400">,</span>
              </span>
              <span className="pl-5">
                <span className="text-teal-400">location</span>
                <span className="text-slate-400">:</span>{" "}
                <span className="text-amber-300">&quot;Mumbai, IN&quot;</span>
                <span className="text-slate-400">,</span>
              </span>
              <span className="pl-5">
                <span className="text-teal-400">skills</span>
                <span className="text-slate-400">: [</span>
              </span>
              <span className="pl-10">
                <span className="text-amber-300">&quot;React&quot;</span>
                <span className="text-slate-400">,</span>{" "}
                <span className="text-amber-300">&quot;Node.js&quot;</span>
                <span className="text-slate-400">,</span>
              </span>
              <span className="pl-10">
                <span className="text-amber-300">&quot;TypeScript&quot;</span>
                <span className="text-slate-400">,</span>
              </span>
              <span className="pl-10">
                <span className="text-amber-300">&quot;Next.js&quot;</span>
                <span className="text-slate-400">,</span>
              </span>
              <span className="pl-5">
                <span className="text-slate-400">],</span>
              </span>
              <span className="pl-5">
                <span className="text-teal-400">openToWork</span>
                <span className="text-slate-400">:</span>{" "}
                <span className="text-orange-400">true</span>
              </span>
              <span>
                <span className="text-slate-300">{"}"}</span>
              </span>
              <span>
                <span className="text-slate-600">{"// Let's build! 🚀"}</span>
              </span>
            </div>
          </div>

          {/* Blinking cursor */}
          <div className="mt-1 ml-[2.75rem]">
            <span className="inline-block w-2 h-[1.1em] bg-blue-400 align-middle animate-pulse" />
          </div>
        </div>
      </div>

      {/* Floating badge — available */}
      <div className="absolute -top-4 -right-4 bg-white border border-border rounded-2xl px-3.5 py-2 shadow-lg flex items-center gap-2">
        <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
        <span className="text-xs font-semibold text-foreground">Available</span>
      </div>

      {/* Floating badge — projects */}
      <div className="absolute -bottom-4 -left-4 bg-primary text-white rounded-2xl px-4 py-2.5 shadow-lg shadow-blue-300/40">
        <p className="text-xs font-bold tracking-wide">3+ Projects Built</p>
      </div>
    </div>
  );
}

// ─── About Graphic ────────────────────────────────────────────────────────────

function AboutGraphic() {
  const stats = [
    { value: "13+", label: "Technologies" },
    { value: "3+", label: "Projects" },
    { value: "B.E.", label: "Degree" },
    { value: "∞", label: "Curiosity" },
  ];

  return (
    <div className="relative flex items-center justify-center h-96">
      {/* Background rings */}
      <div className="absolute w-72 h-72 rounded-full border-2 border-dashed border-blue-100 animate-spin [animation-duration:30s]" />
      <div className="absolute w-56 h-56 rounded-full border border-blue-200/60" />
      <div className="absolute w-40 h-40 rounded-full bg-gradient-to-br from-blue-50 to-blue-100" />

      {/* Stat cards */}
      <div className="relative grid grid-cols-2 gap-4 z-10">
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={`bg-white rounded-2xl p-5 shadow-md border border-border text-center hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-default`}
            style={{ transitionDelay: `${i * 60}ms` }}
          >
            <p className="font-display text-3xl font-bold text-primary mb-1">
              {s.value}
            </p>
            <p className="text-xs text-muted-foreground font-medium">
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Skill Card ───────────────────────────────────────────────────────────────

function SkillCard({
  skill,
  index,
}: {
  skill: { name: string; color: string; category: string };
  index: number;
}) {
  const { ref, inView } = useInView(0.05);
  return (
    <div
      ref={ref}
      className={`group bg-white border border-border rounded-xl p-4 flex flex-col items-center gap-2.5 hover:border-primary hover:shadow-lg transition-all duration-300 cursor-default ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
      style={{ transitionDelay: `${index * 40}ms` }}
    >
      <div
        className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: skill.color + "18" }}
      >
        <div
          className="w-3.5 h-3.5 rounded-full"
          style={{ backgroundColor: skill.color }}
        />
      </div>
      <span className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors text-center leading-tight">
        {skill.name}
      </span>
      <span className="text-[10px] font-mono text-muted-foreground uppercase tracking-wider">
        {skill.category}
      </span>
    </div>
  );
}

// ─── Project Card ─────────────────────────────────────────────────────────────

function ProjectCard({
  project,
  index,
}: {
  project: (typeof projects)[0];
  index: number;
}) {
  const { ref, inView } = useInView(0.1);
  return (
    <div
      ref={ref}
      className={`group bg-card border border-border rounded-2xl overflow-hidden hover:shadow-2xl hover:-translate-y-2 transition-all duration-400 flex flex-col ${
        inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      }`}
      style={{ transitionDelay: `${index * 100}ms` }}
    >
      {/* Top accent stripe */}
      <div
        className="h-1.5 w-full"
        style={{ backgroundColor: project.accentColor }}
      />

      {/* Emoji header */}
      <div
        className="flex items-center justify-center h-28 text-5xl"
        style={{ backgroundColor: project.accentBg }}
      >
        {project.emoji}
      </div>

      <div className="p-6 flex flex-col flex-1">
        <h3 className="font-display text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-muted-foreground text-sm leading-relaxed mb-5 flex-1">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.map((t) => (
            <span
              key={t}
              className="text-xs font-mono bg-muted text-muted-foreground px-2.5 py-1 rounded-lg border border-border"
            >
              {t}
            </span>
          ))}
        </div>
        <button
          className="group/btn flex items-center gap-1.5 text-sm font-semibold transition-all duration-200"
          style={{ color: project.accentColor }}
        >
          <span>View Project</span>
          <ExternalLink
            size={14}
            className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
          />
        </button>
      </div>
    </div>
  );
}

// ─── Contact Info Row ─────────────────────────────────────────────────────────

function ContactRow({
  icon,
  label,
  value,
  href,
}: {
  icon: ReactNode;
  label: string;
  value: string;
  href: string | null;
}) {
  const inner = (
    <div className="flex items-center gap-4 p-4 bg-white rounded-xl border border-border hover:border-primary hover:shadow-md transition-all duration-200 group cursor-pointer">
      <div className="w-10 h-10 bg-secondary rounded-lg flex items-center justify-center text-primary flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-200">
        {icon}
      </div>
      <div>
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-0.5">
          {label}
        </p>
        <p className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
          {value}
        </p>
      </div>
    </div>
  );
  return href ? (
    <a href={href} rel="noopener noreferrer">
      {inner}
    </a>
  ) : (
    <div>{inner}</div>
  );
}

// ─── Contact Form ─────────────────────────────────────────────────────────────

function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  const fieldClass =
    "w-full bg-white border border-border rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/10 transition placeholder:text-slate-300";

  if (sent) {
    return (
      <div className="bg-white rounded-2xl border border-border p-10 flex flex-col items-center justify-center text-center gap-4 h-full">
        <CheckCircle2
          size={48}
          className="text-emerald-500"
          strokeWidth={1.5}
        />
        <h3 className="font-display text-xl font-bold text-foreground">
          Message Sent!
        </h3>
        <p className="text-muted-foreground text-sm max-w-xs">
          Thanks for reaching out, I will get back to you as soon as possible.
        </p>
        <button
          onClick={() => {
            setSent(false);
            setForm({ name: "", email: "", message: "" });
          }}
          className="text-sm text-primary font-semibold hover:underline mt-2"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-2xl border border-border p-7 flex flex-col gap-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1.5">
            Name
          </label>
          <input
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="John Smith"
            className={fieldClass}
          />
        </div>
        <div>
          <label className="block text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1.5">
            Email
          </label>
          <input
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="john@example.com"
            className={fieldClass}
          />
        </div>
      </div>
      <div>
        <label className="block text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1.5">
          Message
        </label>
        <textarea
          required
          rows={5}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell me about the role or project you have in mind..."
          className={`${fieldClass} resize-none`}
        />
      </div>
      <button
        type="submit"
        className="flex items-center justify-center gap-2 w-full bg-primary text-white py-3.5 rounded-xl font-semibold hover:bg-blue-700 active:scale-[0.98] transition-all duration-200 shadow-md shadow-blue-200"
      >
        <Send size={15} />
        Send Message
      </button>
    </form>
  );
}

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollTo(id: string) {
    document
      .getElementById(id.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  }

  return (
    <div className="min-h-screen bg-background text-foreground font-sans antialiased overflow-x-hidden">
      {/* ── Scrollbar hide ── */}
      <style>{`
        ::-webkit-scrollbar { display: none; }
        html { scrollbar-width: none; }
      `}</style>

      {/* ── NAV ─────────────────────────────────────── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/90 backdrop-blur-xl border-b border-border shadow-sm shadow-slate-100"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-6xl mx-auto px-6 h-[68px] flex items-center justify-between">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="font-display text-xl font-extrabold text-primary tracking-tight"
          >
            Ethan.
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => scrollTo("Contact")}
              className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200"
            >
              Hire Me
            </button>
          </div>

          {/* Mobile toggle */}
          <button
            className="md:hidden text-foreground p-1"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-72 border-b border-border" : "max-h-0"
          } bg-white`}
        >
          <div className="px-6 py-4 flex flex-col gap-5">
            {navLinks.map((link) => (
              <button
                key={link}
                onClick={() => scrollTo(link)}
                className="text-left text-sm font-semibold text-foreground hover:text-primary transition-colors"
              >
                {link}
              </button>
            ))}
            <button
              onClick={() => scrollTo("Contact")}
              className="bg-primary text-white text-sm font-semibold px-5 py-2.5 rounded-xl w-full"
            >
              Hire Me
            </button>
          </div>
        </div>
      </nav>

      {/* ── HERO ─────────────────────────────────────── */}
      <section
        id="hero"
        className="relative min-h-screen flex items-center pt-[68px] overflow-hidden"
      >
        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-20 -right-20 w-[700px] h-[700px] bg-blue-50 rounded-full blur-3xl opacity-70" />
          <div className="absolute -bottom-32 -left-16 w-[500px] h-[500px] bg-blue-50 rounded-full blur-3xl opacity-50" />
          <div
            className="absolute inset-0 opacity-[0.35]"
            style={{
              backgroundImage:
                "radial-gradient(circle, #94a3b8 1px, transparent 1px)",
              backgroundSize: "36px 36px",
            }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-6 py-28 w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <div>
            {/* Status pill */}
            <div className="inline-flex items-center gap-2.5 bg-white border border-border text-xs font-mono font-medium px-3.5 py-2 rounded-full shadow-sm mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-muted-foreground">
                Available for opportunities
              </span>
            </div>

            <h1 className="font-display text-5xl sm:text-6xl font-extrabold text-foreground leading-[1.1] mb-4">
              Hi, I&apos;m{" "}
              <span className="text-primary relative inline-block">
                Ethan
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary/30 rounded-full" />
              </span>
            </h1>

            <p className="font-display text-2xl sm:text-3xl text-slate-400 font-medium mb-6 leading-snug">
              Aspiring Full-Stack Developer
            </p>

            <p className="text-muted-foreground text-lg leading-relaxed max-w-md mb-10">
              Computer Engineering graduate passionate about web development,
              software engineering, and building practical applications with
              modern technologies.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => scrollTo("Projects")}
                className="group flex items-center gap-2 bg-primary text-white px-7 py-3.5 rounded-xl font-semibold hover:bg-blue-700 transition-all hover:-translate-y-0.5 shadow-lg shadow-blue-200 text-sm"
              >
                View Projects
                <ArrowRight
                  size={16}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>
              <button
                onClick={() => scrollTo("Contact")}
                className="flex items-center gap-2 border-2 border-border bg-white text-foreground px-7 py-3.5 rounded-xl font-semibold hover:border-primary hover:text-primary transition-all hover:-translate-y-0.5 text-sm"
              >
                Get in Touch
              </button>
            </div>

            {/* Social quick links */}
            <div className="flex items-center gap-5 mt-10">
              <span className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                Find me on
              </span>
              <div className="flex gap-3">
                {[
                  { icon: <Github size={18} />, href: "#" },
                  { icon: <Linkedin size={18} />, href: "#" },
                  {
                    icon: <Mail size={18} />,
                    href: "mailto:ethan@example.com",
                  },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    className="w-9 h-9 rounded-xl border border-border bg-white flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary hover:shadow-md transition-all"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Code window */}
          <div className="hidden lg:flex justify-end">
            <CodeWindow />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2.5 text-muted-foreground">
          <div className="w-px h-10 bg-gradient-to-b from-transparent via-slate-300 to-transparent animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest">
            scroll
          </span>
        </div>
      </section>

      {/* ── ABOUT ─────────────────────────────────────── */}
      <section id="about" className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="01 — About" title="Who I Am" />

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-lg text-foreground leading-relaxed mb-5">
                I&apos;m a{" "}
                <strong className="text-primary font-semibold">
                  Computer Engineering graduate
                </strong>{" "}
                who enjoys creating responsive web applications, solving
                programming challenges, and continuously learning new
                technologies.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-5">
                My journey into software development started with curiosity
                about how the web works. That curiosity grew into a passion for
                building clean, functional, user-centered applications — from
                the interface a user sees to the logic that powers it behind the
                scenes.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-10">
                I&apos;m actively pursuing opportunities as a Full-Stack
                Developer where I can contribute to meaningful projects,
                collaborate with skilled teams, and continue growing as an
                engineer.
              </p>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: "Location", value: "Mumbai, India" },
                  { label: "Degree", value: "Computer Engineering" },
                  { label: "Focus", value: "Full-Stack Dev" },
                  { label: "Status", value: "Open to Work ✦" },
                ].map((item) => (
                  <div
                    key={item.label}
                    className="bg-secondary rounded-xl p-4 border border-border hover:border-primary transition-colors"
                  >
                    <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mb-1">
                      {item.label}
                    </p>
                    <p className="text-sm font-bold text-foreground">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <AboutGraphic />
          </div>
        </div>
      </section>

      {/* ── SKILLS ─────────────────────────────────────── */}
      <section id="skills" className="py-28 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="02 — Skills" title="What I Work With" />
          <p className="text-muted-foreground mt-4 max-w-md">
            A selection of technologies and tools I use to build modern web
            applications.
          </p>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {skills.map((skill, i) => (
              <SkillCard key={skill.name} skill={skill} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS ─────────────────────────────────────── */}
      <section id="projects" className="py-28 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="03 — Projects" title="Things I've Built" />
          <p className="text-muted-foreground mt-4 max-w-md">
            A few projects that showcase my skills across the full stack.
          </p>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-7">
            {projects.map((project, i) => (
              <ProjectCard key={project.title} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ─────────────────────────────────────── */}
      <section id="contact" className="py-28 bg-slate-50">
        <div className="max-w-6xl mx-auto px-6">
          <SectionHeader label="04 — Contact" title="Let's Work Together" />
          <p className="text-muted-foreground mt-4 max-w-lg">
            I&apos;m actively looking for internship and entry-level
            opportunities. Whether you have a role, a project, or just want to
            say hello — I&apos;d love to hear from you.
          </p>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Info */}
            <div className="flex flex-col gap-4">
              {contactItems.map((item) => (
                <ContactRow key={item.label} {...item} />
              ))}

              {/* Divider */}
              <div className="mt-4 p-5 bg-white rounded-2xl border border-border">
                <p className="text-xs font-mono text-muted-foreground uppercase tracking-widest mb-2">
                  Response time
                </p>
                <p className="text-sm text-foreground font-semibold">
                  Within 24–48 hours
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  I reply to every message personally.
                </p>
              </div>
            </div>

            {/* Form */}
            <ContactForm />
          </div>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────── */}
      <footer className="bg-foreground text-white">
        <div className="max-w-6xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-display text-xl font-extrabold text-white mb-1">
              Ethan.
            </p>
            <p className="text-xs text-slate-500 font-mono">
              Full-Stack Developer · Mumbai, India
            </p>
          </div>

          <div className="flex items-center gap-4">
            {[
              { icon: <Github size={18} />, href: "#", label: "GitHub" },
              { icon: <Linkedin size={18} />, href: "#", label: "LinkedIn" },
              {
                icon: <Mail size={18} />,
                href: "mailto:ethan@example.com",
                label: "Email",
              },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className="w-10 h-10 rounded-xl border border-slate-700 flex items-center justify-center text-slate-400 hover:text-white hover:border-slate-500 transition-all"
              >
                {s.icon}
              </a>
            ))}
          </div>

          <p className="text-xs text-slate-600 font-mono">
            &copy; {new Date().getFullYear()} Ethan. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
