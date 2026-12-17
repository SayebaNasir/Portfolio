import { useState, useEffect } from "react";
import {
  Github,
  Linkedin,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  Code2,
  Brain,
  GraduationCap,
  Award,
  Send,
  Menu,
  X,
  ChevronRight,
  Sparkles,
  BookOpen,
} from "lucide-react";
import {
  profile,
  education,
  skillCategories,
  projects,
  research,
  certifications,
} from "./data/portfolioData";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Research", href: "#research" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

function ProjectMedia({ project }) {
  const imgs = project.images || (project.image ? [project.image] : []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (imgs.length <= 1) return;
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % imgs.length);
    }, 2500);
    return () => clearInterval(id);
  }, [imgs.length]);

  if (imgs.length === 0) return null;

  return (
    <div className="relative h-64 sm:h-72 w-full overflow-hidden border-b border-slate-800/80 bg-slate-950">
      <img
        src={imgs[index]}
        alt={project.title}
        className="h-full w-full object-cover object-top transition duration-500 group-hover:scale-105"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
      {project.liveUrl && (
        <a
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/40 bg-slate-950/80 px-3 py-1.5 text-xs font-semibold text-cyan-300 backdrop-blur-md transition hover:bg-cyan-500 hover:text-slate-950"
        >
          Live Demo
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      )}
    </div>
  );
}

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState("All");
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [submitted, setSubmitted] = useState(false);

  const categories = ["All", "Full-Stack", "Machine Learning", "Graphics", "Systems"];
  const filteredProjects =
    activeCategory === "All"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 relative overflow-x-hidden">
      {/* Ambient background glow */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="absolute top-1/3 -right-40 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#"
            className="text-lg font-bold tracking-tight text-white flex items-center gap-2"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-indigo-500 text-slate-950 font-mono text-sm font-extrabold">
              SN
            </span>
            <span>Sayeba Nasir</span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-cyan-500/50 hover:text-cyan-400"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-slate-800 p-2 text-slate-400 transition hover:border-cyan-500/50 hover:text-cyan-400"
            >
              <Linkedin className="h-4 w-4" />
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden rounded-lg border border-slate-800 p-2 text-slate-300"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-800 bg-slate-950 px-6 py-4 space-y-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-sm font-medium text-slate-300 hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6">
        {/* Hero Section */}
        <section className="py-16 md:py-24 flex flex-col-reverse md:flex-row items-center justify-between gap-12">
          <div className="flex flex-col items-start gap-6 flex-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-xs font-medium text-cyan-300">
              <Sparkles className="h-3.5 w-3.5" />
              <span>{profile.availability}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Hi, I&apos;m{" "}
              <span className="bg-gradient-to-r from-cyan-400 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                {profile.name}
              </span>
            </h1>

            <p className="text-xl sm:text-2xl font-medium text-slate-300">
              {profile.role}
            </p>

            <p className="max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed">
              {profile.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-400"
              >
                View Projects
                <ChevronRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/70 px-5 py-3 text-sm font-semibold text-slate-200 transition hover:border-cyan-500/50 hover:text-white"
              >
                Contact Me
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-4 text-sm text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-cyan-400" />
                {profile.location}
              </span>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-1.5 hover:text-cyan-400 transition"
              >
                <Mail className="h-4 w-4 text-cyan-400" />
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-cyan-400 transition"
              >
                <Github className="h-4 w-4 text-cyan-400" />
                github.com/SayebaNasir
              </a>
            </div>
          </div>

          {/* Profile Photo */}
          <div className="relative shrink-0">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-cyan-400 via-sky-500 to-fuchsia-500 blur-2xl opacity-60 animate-pulse" />
            <div className="relative h-64 w-64 sm:h-72 sm:w-72 md:h-80 md:w-80 overflow-hidden rounded-3xl bg-slate-900 shadow-[0_0_45px_rgba(34,211,238,0.45)]">
              <img
                src="/profile.jpg"
                alt={profile.name}
                className="h-full w-full object-cover object-top"
              />
            </div>
          </div>
        </section>

        {/* About & Education */}
        <section id="about" className="py-16 border-t border-slate-800/80">
          <div className="flex items-center gap-3 mb-8">
            <GraduationCap className="h-6 w-6 text-cyan-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Education & Background
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {education.map((edu, idx) => (
              <div
                key={idx}
                className={`rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700 ${
                  idx === 0 ? "md:col-span-2" : ""
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2 mb-2">
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {edu.institution}
                    </h3>
                    <p className="text-sm text-slate-400">{edu.location}</p>
                  </div>
                  <span className="rounded-full bg-slate-800 px-3 py-1 text-xs font-mono text-cyan-300">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm sm:text-base font-medium text-slate-200 mt-2">
                  {edu.degree}
                </p>
                <p className="text-sm font-semibold text-cyan-400 mt-1">
                  {edu.grade}
                </p>
                {edu.coursework.length > 0 && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2">
                      Relevant Coursework
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {edu.coursework.map((course) => (
                        <span
                          key={course}
                          className="rounded-lg border border-slate-800 bg-slate-950/70 px-2.5 py-1 text-xs text-slate-300"
                        >
                          {course}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Technical Skills */}
        <section id="skills" className="py-16 border-t border-slate-800/80">
          <div className="flex items-center gap-3 mb-8">
            <Code2 className="h-6 w-6 text-cyan-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Technical Skills
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skillCategories.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-cyan-500/30"
              >
                <h3 className="text-base font-semibold text-white mb-4">
                  {cat.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg bg-slate-800/80 px-2.5 py-1 text-xs font-medium text-slate-200 border border-slate-700/60"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-16 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <Code2 className="h-6 w-6 text-cyan-400" />
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Featured Projects
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                    activeCategory === cat
                      ? "bg-cyan-500 text-slate-950 font-semibold"
                      : "border border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {filteredProjects.map((project) => (
              <article
                key={project.title}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 transition hover:border-cyan-500/40"
              >
                <div>
                  <ProjectMedia project={project} />

                  <div className="p-6 pb-0">
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <span className="rounded-md bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 text-xs font-medium text-cyan-300">
                        {project.category}
                      </span>
                      <span className="text-xs font-mono text-slate-400">
                        {project.period}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-white mt-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-slate-300 mt-2 leading-relaxed">
                      {project.summary}
                    </p>

                    <ul className="mt-4 space-y-1.5 text-xs sm:text-sm text-slate-400 list-disc list-inside">
                      {project.highlights.map((item, i) => (
                        <li key={i} className="leading-relaxed">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="m-6 mt-6 pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tech.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded bg-slate-800 px-2 py-0.5 text-[11px] font-mono text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-cyan-400 transition"
                      >
                        <Github className="h-3.5 w-3.5" />
                        GitHub
                      </a>
                    )}
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
                      >
                        Live Demo
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Research */}
        <section id="research" className="py-16 border-t border-slate-800/80">
          <div className="flex items-center gap-3 mb-8">
            <Brain className="h-6 w-6 text-cyan-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Research
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {research.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-indigo-500/40"
              >
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 text-xs font-medium text-indigo-300">
                    <BookOpen className="h-3 w-3" />
                    {item.type}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {item.period}
                  </span>
                </div>
                <h3 className="text-base sm:text-lg font-bold text-white leading-snug">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-400 mt-3 leading-relaxed">
                  {item.description}
                </p>
                <div className="flex flex-wrap gap-2 mt-4">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-800/80 px-2.5 py-1 text-xs font-mono text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Certifications & Achievements */}
        <section id="achievements" className="py-16 border-t border-slate-800/80">
          <div className="flex items-center gap-3 mb-8">
            <Award className="h-6 w-6 text-cyan-400" />
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Certifications & Achievements
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex flex-col justify-between rounded-2xl border border-slate-800 bg-slate-900/50 p-5 transition hover:border-cyan-500/30"
              >
                <div>
                  <p className="text-xs font-mono text-cyan-400 mb-1">
                    {cert.date}
                  </p>
                  <h3 className="text-sm sm:text-base font-semibold text-white">
                    {cert.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1">
                    {cert.issuer}
                  </p>
                </div>

                {cert.credentialUrl && (
                  <div className="mt-4 pt-3 border-t border-slate-800/80">
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-400 hover:text-cyan-300 transition"
                    >
                      View Certificate
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-16 border-t border-slate-800/80">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Get In Touch
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed mb-6">
                I&apos;m currently seeking software engineering internship and
                full-stack / ML opportunities. Feel free to reach out via email,
                phone, or the contact form.
              </p>

              <div className="space-y-4 text-sm">
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900">
                    <Mail className="h-4 w-4 text-cyan-400" />
                  </span>
                  <span>{profile.email}</span>
                </a>
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-3 text-slate-300 hover:text-cyan-400 transition"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900">
                    <Phone className="h-4 w-4 text-cyan-400" />
                  </span>
                  <span>{profile.phone}</span>
                </a>
                <div className="flex items-center gap-3 text-slate-300">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-slate-900">
                    <MapPin className="h-4 w-4 text-cyan-400" />
                  </span>
                  <span>{profile.location}</span>
                </div>
              </div>
            </div>

            <form
              onSubmit={handleContactSubmit}
              className="rounded-2xl border border-slate-800 bg-slate-900/50 p-6 space-y-4"
            >
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="Your name"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="you@example.com"
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Write your message..."
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 focus:border-cyan-500 focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
              >
                <Send className="h-4 w-4" />
                {submitted ? "Opening Email Client..." : "Send Message"}
              </button>
            </form>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-800/80 py-8 text-center text-xs text-slate-500">
        <p>© {new Date().getFullYear()} {profile.name}. Built with React, Vite & Tailwind CSS.</p>
      </footer>
    </div>
  );
}
