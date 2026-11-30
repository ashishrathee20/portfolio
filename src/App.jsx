import { useEffect, useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Download, Mail, MapPin, Menu, Moon, Sun, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./brandIcons";
import { about, education, experience, profile, projects, skills, stats } from "./data";

const YEAR = new Date().getFullYear();

const NAV = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "contact", label: "Contact" },
];

// ------------------------------------------------------------------ hooks

function useTheme() {
  const [theme, setTheme] = useState(() =>
    document.documentElement.classList.contains("dark") ? "dark" : "light",
  );
  useEffect(() => {
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      localStorage.setItem("theme", theme);
    } catch {
      /* storage may be unavailable (private mode); the theme still works for this visit */
    }
  }, [theme]);
  return [theme, () => setTheme((t) => (t === "dark" ? "light" : "dark"))];
}

// Fades sections in as they scroll into view (disabled for reduced-motion users via CSS).
function useReveal() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("is-visible");
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return ref;
}

// ------------------------------------------------------------------ building blocks

function Section({ id, index, title, children }) {
  const ref = useReveal();
  return (
    <section id={id} ref={ref} className="reveal scroll-mt-24 py-16 sm:py-20">
      <div className="mb-8 flex items-baseline gap-3">
        <span className="font-mono text-sm text-accent">{String(index).padStart(2, "0")}</span>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        <span className="ml-2 h-px flex-1 bg-line" aria-hidden="true" />
      </div>
      {children}
    </section>
  );
}

function Tag({ children }) {
  return (
    <span className="rounded-full border border-line bg-surface px-2.5 py-1 font-mono text-xs text-muted">
      {children}
    </span>
  );
}

function IconLink({ href, label, children }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      aria-label={label}
      title={label}
      className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:-translate-y-0.5 hover:border-accent hover:text-accent"
    >
      {children}
    </a>
  );
}

function Socials() {
  return (
    <div className="flex items-center gap-2">
      <IconLink href={profile.github} label="GitHub">
        <GitHubIcon className="size-[18px]" />
      </IconLink>
      <IconLink href={profile.linkedin} label="LinkedIn">
        <LinkedInIcon className="size-[18px]" />
      </IconLink>
      <IconLink href={`mailto:${profile.email}`} label="Email">
        <Mail className="size-[18px]" />
      </IconLink>
    </div>
  );
}

// ------------------------------------------------------------------ sections

function Nav({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-line/60 bg-bg/75 backdrop-blur-md">
      <nav className="mx-auto flex h-16 max-w-5xl items-center justify-between px-5" aria-label="Main">
        <a href="#top" className="font-semibold tracking-tight">
          Ashish<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {NAV.map((n) => (
            <li key={n.id}>
              <a href={`#${n.id}`} className="rounded-md px-3 py-2 text-sm text-muted transition hover:text-fg">
                {n.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
            className="grid size-9 place-items-center rounded-md text-muted transition hover:bg-surface hover:text-fg"
          >
            {theme === "dark" ? <Sun className="size-[18px]" /> : <Moon className="size-[18px]" />}
          </button>
          <a
            href={profile.resume}
            target="_blank"
            rel="noreferrer"
            className="hidden items-center gap-1.5 rounded-md bg-accent px-3 py-2 text-sm font-medium text-white transition hover:brightness-110 sm:flex"
          >
            <Download className="size-4" /> Resume
          </a>
          <button
            onClick={() => setOpen((o) => !o)}
            aria-label="Menu"
            aria-expanded={open}
            className="grid size-9 place-items-center rounded-md text-muted hover:bg-surface md:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-line bg-bg md:hidden">
          <ul className="mx-auto max-w-5xl px-5 py-3">
            {[...NAV, { id: "resume", label: "Resume" }].map((n) => (
              <li key={n.id}>
                <a
                  href={n.id === "resume" ? profile.resume : `#${n.id}`}
                  onClick={() => setOpen(false)}
                  className="block rounded-md px-2 py-2.5 text-muted hover:bg-surface hover:text-fg"
                >
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}

function Hero() {
  const [lead, rest] = profile.headline.split(", from");
  return (
    <section id="top" className="pt-16 pb-10 sm:pt-24">
      <div className="flex flex-wrap gap-2">
        {profile.tags.map((t, i) => (
          <span
            key={t}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3 py-1 text-xs text-muted"
          >
            {i === profile.tags.length - 1 && <MapPin className="size-3.5" />}
            {t}
          </span>
        ))}
      </div>

      <h1 className="mt-6 text-5xl font-bold tracking-tight sm:text-7xl">{profile.name}</h1>
      <p className="mt-5 max-w-2xl text-xl font-medium text-fg sm:text-2xl">
        {lead}, <span className="gradient-text">from{rest}</span>
      </p>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted">{profile.intro}</p>

      <div className="mt-8 flex flex-wrap items-center gap-3">
        <a
          href="#projects"
          className="group inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 font-medium text-white shadow-lg shadow-accent/25 transition hover:brightness-110"
        >
          See my work <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
        </a>
        <a
          href="#contact"
          className="inline-flex items-center gap-2 rounded-lg border border-line px-5 py-3 font-medium transition hover:border-accent hover:text-accent"
        >
          Get in touch
        </a>
        <div className="ml-1">
          <Socials />
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about" index={1} title="About">
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-4 leading-relaxed text-muted">
          {about.map((p) => (
            <p key={p.slice(0, 20)}>{p}</p>
          ))}
        </div>
        <div>
          <p className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">PaisaPilot by the numbers</p>
          <dl className="grid grid-cols-2 gap-3">
            {stats.map((s) => (
              <div key={s.label} className="card p-4">
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-2xl font-bold tracking-tight text-fg sm:text-3xl">{s.value}</dd>
                <dd className="mt-1 text-sm text-muted">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience" index={2} title="Experience">
      <ol className="relative space-y-10 border-l border-line pl-6 sm:pl-8">
        {experience.map((job) => (
          <li key={job.company} className="relative">
            <span
              className="absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-accent bg-bg sm:-left-[39px]"
              aria-hidden="true"
            />
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
              <a href={job.url} target="_blank" rel="noreferrer" className="group inline-flex items-center gap-2.5">
                <img src={job.logo} alt="" className="size-7 rounded-md" />
                <h3 className="text-lg font-semibold group-hover:text-accent">{job.company}</h3>
                <ArrowUpRight className="size-4 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
              </a>
              <span className="font-mono text-sm text-muted">{job.dates}</span>
            </div>
            <p className="mt-1 text-muted">
              {job.role} · {job.location}
            </p>
            <ul className="mt-4 space-y-2 text-muted">
              {job.points.map((p) => (
                <li key={p.slice(0, 24)} className="flex gap-3 leading-relaxed">
                  <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-4 flex flex-wrap gap-2">
              {job.tech.map((t) => (
                <Tag key={t}>{t}</Tag>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

// Horizontal bars on one shared axis: this project in the accent, comparisons in gray.
// Names and values are always visible as text; hover or focus adds the detail, and a
// table carries the same data for screen readers.
function BenchmarkChart({ data }) {
  const max = Math.max(...data.groups.flatMap((g) => g.bars.map((b) => b.value)));
  return (
    <figure className="border-b border-line bg-surface px-6 py-6 sm:px-8">
      <figcaption className="text-sm font-medium">{data.title}</figcaption>
      <div className="mt-5 grid gap-6 sm:grid-cols-2">
        {data.groups.map((g) => (
          <div key={g.title}>
            <p className="text-xs text-muted">{g.title}</p>
            <div className="mt-3 space-y-3">
              {g.bars.map((b) => (
                <div
                  key={b.label}
                  tabIndex={0}
                  aria-label={`${b.label}: ${b.value} thousand requests per second, ${b.note}`}
                  className="group relative rounded-md outline-offset-4"
                >
                  <div className="flex items-baseline justify-between gap-3 text-xs">
                    <span className={b.highlight ? "font-medium text-fg" : "text-muted"}>{b.label}</span>
                    <span className="tabular-nums text-fg">
                      {b.value}k <span className="text-muted">· {b.note}</span>
                    </span>
                  </div>
                  <div className="mt-1.5 h-3">
                    <div
                      className="h-3 rounded-r-[4px]"
                      style={{
                        width: `${(b.value / max) * 100}%`,
                        background: b.highlight ? "var(--accent)" : "var(--chart-muted)",
                      }}
                    />
                  </div>
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-8 right-0 z-10 hidden whitespace-nowrap rounded-md border border-line bg-surface px-2 py-1 text-xs text-fg shadow-sm group-hover:block group-focus-visible:block"
                  >
                    {b.value.toLocaleString("en-US")},000 requests/s · {b.note} · {b.detail}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 text-xs leading-relaxed text-muted">{data.caption}</p>
      <table className="sr-only">
        <caption>{data.title}</caption>
        <thead>
          <tr>
            <th scope="col">Scenario</th>
            <th scope="col">Server</th>
            <th scope="col">Thousand requests per second</th>
            <th scope="col">Latency</th>
          </tr>
        </thead>
        <tbody>
          {data.groups.flatMap((g) =>
            g.bars.map((b) => (
              <tr key={g.title + b.label}>
                <td>{g.title}</td>
                <td>{b.label}</td>
                <td>{b.value}</td>
                <td>{b.note}</td>
              </tr>
            )),
          )}
        </tbody>
      </table>
    </figure>
  );
}

function FeaturedProject({ p }) {
  return (
    <article className="card overflow-hidden">
      {p.image ? (
        <a
          href={p.links.live ?? p.links.github}
          target="_blank"
          rel="noreferrer"
          className="group block overflow-hidden border-b border-line bg-surface"
        >
          <img
            src={p.image}
            alt={p.imageAlt}
            loading="lazy"
            className="aspect-[16/9] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
        </a>
      ) : (
        p.benchmarks && <BenchmarkChart data={p.benchmarks} />
      )}
      <div className="p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {p.logo && <img src={p.logo} alt="" className="size-10 rounded-xl" />}
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-semibold">{p.name}</h3>
                <span className="rounded-full bg-accent/15 px-2 py-0.5 text-xs font-medium text-accent">Featured</span>
              </div>
              <p className="text-sm text-muted">{p.tagline}</p>
            </div>
          </div>
          <div className="flex gap-2">
            <a
              href={p.links.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-md border border-line px-3 py-1.5 text-sm transition hover:border-accent hover:text-accent"
            >
              <GitHubIcon className="size-4" /> Code
            </a>
            {(p.links.live || p.links.benchmarks) && (
              <a
                href={p.links.live ?? p.links.benchmarks}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md bg-accent px-3 py-1.5 text-sm font-medium text-white transition hover:brightness-110"
              >
                {p.links.live ? "Live demo" : "Benchmarks"} <ArrowUpRight className="size-4" />
              </a>
            )}
          </div>
        </div>

        <p className="mt-5 leading-relaxed text-muted">{p.description}</p>
        <ul className="mt-4 grid gap-2.5 text-sm text-muted md:grid-cols-2">
          {p.points.map((pt) => (
            <li key={pt.slice(0, 24)} className="flex gap-3 leading-relaxed">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent/70" aria-hidden="true" />
              {pt}
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </div>
        {p.note && <p className="mt-4 text-xs text-muted">{p.note}</p>}
      </div>
    </article>
  );
}

function InProgressProject({ p }) {
  return (
    <article className="rounded-2xl border border-dashed border-line p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-semibold">{p.name}</h3>
        <span className="rounded-full border border-amber-500/40 bg-amber-500/10 px-2 py-0.5 text-xs font-medium text-amber-600 dark:text-amber-400">
          {p.status}
        </span>
      </div>
      <p className="mt-1 font-mono text-sm text-muted">{p.tagline}</p>
      <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {p.tech.map((t) => (
          <Tag key={t}>{t}</Tag>
        ))}
      </div>
    </article>
  );
}

function Projects() {
  return (
    <Section id="projects" index={3} title="Projects">
      <div className="space-y-6">
        {projects.map((p) =>
          p.featured ? <FeaturedProject key={p.name} p={p} /> : <InProgressProject key={p.name} p={p} />,
        )}
      </div>
    </Section>
  );
}

function Skills() {
  return (
    <Section id="skills" index={4} title="Skills & Education">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((s) => (
          <div key={s.group} className="card p-5">
            <h3 className="mb-3 text-sm font-semibold">{s.group}</h3>
            <div className="flex flex-wrap gap-2">
              {s.items.map((i) => (
                <Tag key={i}>{i}</Tag>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {education.map((e) => (
          <div key={e.school} className="card p-5">
            <p className="font-mono text-xs text-muted">{e.dates}</p>
            <h3 className="mt-2 font-semibold">{e.school}</h3>
            <p className="mt-1 text-sm text-muted">
              {e.detail} · {e.place}
            </p>
          </div>
        ))}
      </div>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact" index={5} title="Contact">
      <div className="card relative overflow-hidden p-8 text-center sm:p-12">
        <div className="glow pointer-events-none absolute inset-0" aria-hidden="true" />
        <h3 className="relative text-2xl font-semibold tracking-tight sm:text-3xl">Let's build something.</h3>
        <p className="relative mx-auto mt-3 max-w-xl text-muted">
          I'm interested in Full Stack, Backend and AI-enabled product roles. The fastest way to reach me is email, and
          I'm also on LinkedIn.
        </p>
        <a
          href={`mailto:${profile.email}`}
          className="relative mt-7 inline-flex max-w-full items-center gap-2 rounded-xl bg-accent px-6 py-3.5 font-medium text-white shadow-lg shadow-accent/25 transition hover:brightness-110"
        >
          <Mail className="size-5 shrink-0" />
          <span className="truncate">{profile.email}</span>
        </a>
        <div className="relative mt-6 flex justify-center">
          <Socials />
        </div>
      </div>
    </Section>
  );
}

// ------------------------------------------------------------------ app

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <div className="relative min-h-screen">
      <div className="backdrop pointer-events-none fixed inset-0 -z-10" aria-hidden="true" />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-accent focus:px-3 focus:py-2 focus:text-white"
      >
        Skip to content
      </a>
      <Nav theme={theme} toggleTheme={toggleTheme} />
      <main id="main" className="mx-auto max-w-5xl px-5">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <footer className="mx-auto mt-10 max-w-5xl border-t border-line px-5 py-8 text-sm text-muted">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p>
            © {YEAR} {profile.name}
          </p>
          <p>Built with React, Vite and Tailwind CSS</p>
        </div>
      </footer>
    </div>
  );
}
