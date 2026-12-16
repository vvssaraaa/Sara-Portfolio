import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, BookMarked, BookOpen, Clapperboard, Code2, Dumbbell, FileText, Flower2, Gamepad2, Github, Linkedin, Mail, MapPin, Maximize2, PenLine, Trophy, X } from "lucide-react";
import { about, experience, hackathon, profile, projects, softSkills, teamProjects, technicalSkills } from "./data.js";
import bellDay from "./assets/bell-light.gif";
import bellNight from "./assets/bell-dark.gif";
import codeButtonDay from "./assets/code-button-light.png";
import codeButtonNight from "./assets/code-button-dark.png";
import dividerTwoDay from "./assets/divider-2-light.png";
import dividerTwoNight from "./assets/divider-2-dark.png";
import dividerMountainDay from "./assets/divider-mountain-light.png";
import dividerMountainNight from "./assets/divider-mountain-dark.png";
import mountainIconDay from "./assets/mountain-icon-light.png";
import mountainIconNight from "./assets/mountain-icon-dark.png";
import trainDay from "./assets/hero-train-day.gif";
import trainNight from "./assets/hero-train-night.gif";
import ThemeToggle from "./ThemeToggle.jsx";

const nav = [["About", "#about"], ["Projects", "#projects"], ["Experience", "#experience"], ["Skills", "#skills"], ["Contact", "#contact"]];

const eyebrow = "font-mono text-xs uppercase tracking-[0.2em] text-primary";
const heading = "font-display text-4xl uppercase tracking-wide sm:text-5xl";
const pill = "rounded-full border border-border bg-background/80 px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-foreground";
const btn = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors";
const btnPrimary = `${btn} bg-primary text-primary-foreground hover:bg-primary/85`;
const btnOutline = `${btn} border border-primary/60 hover:bg-accent`;
const cardLink = "inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-2 text-sm font-bold text-foreground shadow-sm transition-[transform,background-color,border-color,box-shadow] hover:-translate-y-0.5 hover:border-primary hover:bg-accent hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none motion-reduce:hover:translate-y-0";
const projectList = [...projects, ...teamProjects];
const featuredProjects = projectList.filter((project) => project.featured);
const sideBySideProjects = projectList.filter((project) => !project.featured && project.videoLayout === "native-left");
const researchProjects = projectList.filter((project) => !project.featured && project.research);
const otherProjects = projectList.filter((project) => !project.featured && project.videoLayout !== "native-left" && !project.research);
const regularProjects = [...sideBySideProjects, ...otherProjects];
const allProjects = [...featuredProjects, ...regularProjects, ...researchProjects];
const interests = [
  { label: "Coding", Icon: Code2 },
  { label: "Reading", Icon: BookOpen },
  { label: "Writing", Icon: PenLine },
  { label: "Yin yoga", Icon: Flower2 },
  { label: "Weight training", Icon: Dumbbell },
  { label: "Anime", Icon: Clapperboard },
  { label: "Gaming", Icon: Gamepad2 },
  { label: "Manga", Icon: BookMarked },
];

const Spark = () => <span className="text-primary" aria-hidden="true">✦</span>;

function ThemeArt({ dark, light, className = "" }) {
  return (
    <span
      aria-hidden="true"
      className={`theme-art ${className}`}
      style={{
        "--art-dark": `url("${dark}")`,
        "--art-light": `url("${light}")`,
      }}
    />
  );
}

function DemoFrame({ className = "", label, onOpenDemo, children }) {
  return (
    <div className={`group relative overflow-hidden ${className}`}>
      {children}
      {onOpenDemo && (
        <button
          type="button"
          onClick={onOpenDemo}
          aria-label={`Open ${label} demo in a larger view`}
          title="Enlarge demo"
          className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full border border-white/30 bg-background/85 text-foreground shadow-sm backdrop-blur transition-opacity duration-200 hover:bg-primary hover:text-primary-foreground focus-visible:bg-primary focus-visible:text-primary-foreground opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:group-focus-within:opacity-100 motion-reduce:transition-none"
        >
          <Maximize2 className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}

/** Shows a photo or demo video, with a placeholder when neither is available. */
function Photo({ src, video, alt, label, className, fillVideo = false, naturalVideo = false, coverVideo = false, research = false, uniform = false, onOpenDemo }) {
  if (video && uniform) {
    return (
      <DemoFrame className={`aspect-[16/10] w-full bg-card ${className}`} label={label} onOpenDemo={onOpenDemo}>
        <video src={video} aria-label={alt} controls preload="metadata" playsInline className="absolute inset-0 h-full w-full object-contain" />
      </DemoFrame>
    );
  }
  if (video && naturalVideo) {
    return (
      <DemoFrame className={`aspect-[187/427] w-full ${className}`} label={label} onOpenDemo={onOpenDemo}>
        <video src={video} aria-label={alt} controls preload="metadata" playsInline className="absolute inset-0 h-full w-full object-cover" />
      </DemoFrame>
    );
  }
  if (video && fillVideo) {
    return (
      <DemoFrame className={`aspect-video w-full bg-black lg:aspect-auto ${className}`} label={label} onOpenDemo={onOpenDemo}>
        <video src={video} aria-label={alt} controls preload="metadata" playsInline className="absolute inset-0 h-full w-full object-cover" />
      </DemoFrame>
    );
  }
  if (video && coverVideo) {
    return (
      <DemoFrame className={className} label={label} onOpenDemo={onOpenDemo}>
        <video src={video} aria-label={alt} controls preload="metadata" playsInline className="block h-auto w-full" />
      </DemoFrame>
    );
  }
  if (video) {
    return (
      <DemoFrame className={`aspect-[16/10] w-full bg-black ${className}`} label={label} onOpenDemo={onOpenDemo}>
        <video src={video} aria-label={alt} controls preload="metadata" playsInline className="absolute inset-0 h-full w-full object-contain" />
      </DemoFrame>
    );
  }
  if (research) {
    return (
      <div className={`grid aspect-[16/10] w-full place-items-center bg-gradient-to-br from-secondary via-card to-accent/40 p-6 text-center ${className}`}>
        <div className="max-w-sm">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-primary/40 bg-primary/10">
            <svg viewBox="0 0 32 32" className="h-7 w-7" aria-hidden="true">
              <path fill="#3776AB" d="M16 2C11 2 9 2 8 4 7 5 7 7 7 9h10v2H6c-3 0-4 2-4 5s1 5 4 5h3v-3c0-2 2-4 4-4h7c2 0 4-2 4-4V6c0-3-3-4-8-4Z" />
              <circle cx="12" cy="6" r="1" fill="white" />
              <path fill="#FFD43B" d="M16 30c5 0 7 0 8-2 1-1 1-3 1-5H15v-2h11c3 0 4-2 4-5s-1-5-4-5h-3v3c0 2-2 4-4 4h-7c-2 0-4 2-4 4v4c0 3 3 4 8 4Z" />
              <circle cx="20" cy="26" r="1" fill="white" />
            </svg>
          </span>
          <p className="mt-4 font-mono text-sm uppercase tracking-[0.18em] text-primary">Research project</p>
          <p className="mt-2 font-display text-3xl uppercase leading-tight text-foreground sm:text-4xl">{label}</p>
          <p className="mt-3 text-sm leading-relaxed text-foreground sm:text-base">9 local LLMs evaluated across 164 programming tasks</p>
        </div>
      </div>
    );
  }
  if (src) return <img src={src} alt={alt} loading="lazy" className={`w-full object-cover ${className}`} />;
  return (
    <div className={`relative grid w-full place-items-center overflow-hidden bg-gradient-to-br from-accent to-muted ${className}`}>
      <span className="px-4 text-center font-display text-2xl uppercase leading-tight tracking-wide text-foreground/25 sm:text-3xl">{label}</span>
      <span className="absolute bottom-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-muted-foreground">Photo coming soon</span>
    </div>
  );
}

function Tags({ tags, className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-1.5 ${className}`}>
      {tags.split(", ").map((t) => <li key={t} className={pill}>{t}</li>)}
    </ul>
  );
}

function ProjectCard({ p, n, featured = false, wide = false, onOpenDemo }) {
  const fillVideo = p.videoLayout === "fill-left";
  const naturalVideo = p.videoLayout === "native-left";
  const coverVideo = p.videoLayout === "cover";
  const cardLayout = featured || fillVideo || wide
    ? "col-span-full lg:grid lg:grid-cols-[1.25fr_1fr]"
    : naturalVideo
      ? "lg:grid lg:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)]"
      : "";
  const mediaLayout = p.video
    ? naturalVideo ? "mx-auto w-full max-w-[260px] lg:mx-0" : ""
    : featured || wide
      ? "aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-64"
      : "aspect-[16/10]";

  return (
    <article className={`scroll-mt-20 flex flex-col overflow-hidden rounded-xl border border-primary/30 bg-secondary/60 transition-[transform,border-color,box-shadow] duration-300 hover:-translate-y-1 hover:border-primary/80 hover:shadow-md hover:shadow-primary/10 motion-reduce:transition-none motion-reduce:hover:translate-y-0 ${featured ? "border-primary/70 ring-1 ring-primary/30 shadow-md shadow-primary/10" : ""} ${cardLayout}`}>
      <Photo src={p.photo} video={p.video} alt={`Demo video for ${p.title}`} label={p.title} className={mediaLayout} fillVideo={fillVideo} naturalVideo={naturalVideo} coverVideo={coverVideo} research={p.research} onOpenDemo={p.video && onOpenDemo ? () => onOpenDemo(p) : undefined} />
      <div className="flex flex-1 flex-col gap-4 p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            {p.category && (
              <p className="mb-2 inline-flex rounded-full border border-border bg-background/80 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-foreground">
                {featured ? `Featured · ${p.category}` : p.category}
              </p>
            )}
            <h3 className={`font-display uppercase leading-tight tracking-wide ${featured ? "text-3xl sm:text-4xl" : "text-2xl"}`}>{p.title}</h3>
          </div>
          <span className="shrink-0 font-display text-2xl text-primary" aria-hidden="true">{String(n).padStart(2, "0")}</span>
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">{p.text}</p>
        {p.mine && <p className="border-l-2 border-primary pl-3 text-sm leading-relaxed">{p.mine}</p>}
        <Tags tags={p.tags} />
        <div className="mt-auto flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
          {p.link ? (
            <a href={p.link} target="_blank" rel="noopener" className={cardLink}>
              <Github className="h-4 w-4 text-primary" aria-hidden="true" /> View code
              <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="sr-only"> for {p.title}</span>
            </a>
          ) : !p.report ? (
            <span className="font-mono text-[0.7rem] uppercase tracking-wider text-muted-foreground">Code not public</span>
          ) : null}
          {p.report && (
            <a href={p.report} target="_blank" rel="noopener" className={cardLink}>
              <FileText className="h-4 w-4 text-primary" aria-hidden="true" /> Read report
              <ArrowUpRight className="h-4 w-4 text-primary" aria-hidden="true" />
              <span className="sr-only"> for {p.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function App() {
  const [expandedDemo, setExpandedDemo] = useState(null);
  const demoDialogRef = useRef(null);

  useEffect(() => {
    const dialog = demoDialogRef.current;
    if (!dialog) return;
    if (expandedDemo && !dialog.open) dialog.showModal();
    if (!expandedDemo && dialog.open) dialog.close();
  }, [expandedDemo]);

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-50 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <a href="#top" className="flex shrink-0 items-center gap-2 font-display text-lg uppercase tracking-wider">
            <ThemeArt dark={mountainIconNight} light={mountainIconDay} className="h-8 w-8" />
            <span>Sara<span className="text-primary">.</span>M</span>
          </a>
          <div className="flex items-center gap-3 sm:gap-5">
            <nav aria-label="Main" className="flex items-center gap-4 sm:gap-6">
              {nav.map(([label, href], i) => (
                <a key={href} href={href} className={`font-mono text-xs uppercase tracking-widest text-muted-foreground hover:text-foreground ${i === 0 || i === 4 ? "" : "hidden md:inline"}`}>{label}</a>
              ))}
            </nav>
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main id="top">
        {/* Landing */}
        <section className="relative isolate overflow-hidden">
          <div
            aria-hidden="true"
            className="hero-background pointer-events-none absolute inset-0"
            style={{
              "--hero-image-day": `url("${trainDay}")`,
              "--hero-image-night": `url("${trainNight}")`,
            }}
          />
          <div className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:min-h-[calc(100svh-3.5rem)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16">
            <div className="min-w-0">
              <p className="font-mono text-xs uppercase tracking-[0.5em] text-primary">Hello, I'm</p>
              <h1 className="mt-2 font-display text-4xl uppercase leading-[1.05] tracking-wide sm:text-5xl lg:text-6xl">
                Sara Mohammedi
              </h1>
              <p className="mt-2 text-base font-semibold text-primary sm:text-lg">Software developer</p>
              <p className="mt-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest">
                <MapPin className="h-4 w-4 text-primary" aria-hidden="true" /> Based in Oslo, Norway
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#projects" className={btnPrimary}>
                  <ThemeArt dark={codeButtonNight} light={codeButtonDay} className="h-6 w-6" />
                  See my projects
                </a>
                <a href={profile.github} target="_blank" rel="noopener" className={btnOutline}><Github className="h-5 w-5" aria-hidden="true" /> GitHub</a>
              </div>
            </div>

            <aside id="about" className="scroll-mt-20 rounded-2xl border border-primary/35 bg-card/85 p-5 shadow-xl shadow-black/20 backdrop-blur-md sm:p-7">
              <p className={eyebrow}>Get to know me</p>
              <h2 className="mt-2 font-display text-3xl uppercase tracking-wide sm:text-4xl">About me</h2>
              <div className="mt-5">
                <p className="mb-2 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-primary">My story</p>
                <div className="space-y-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {[...about.professional, ...about.personal].map((t) => <p key={t}>{t}</p>)}
                </div>
              </div>
              <div className="mt-5 rounded-xl border border-primary/45 bg-primary/10 px-4 py-3 sm:px-5 sm:py-4">
                <p className="font-mono text-[0.65rem] uppercase tracking-[0.18em] text-primary">Currently looking for</p>
                <p className="mt-1 font-display text-lg uppercase tracking-wide text-foreground sm:text-xl">Internship and junior developer roles</p>
              </div>
              <div className="mt-6 border-t border-border pt-5">
                <p className="mb-3 font-mono text-[0.65rem] uppercase tracking-[0.2em] text-primary">Things I enjoy</p>
                <ul aria-label="Interests" className="flex flex-wrap gap-2">
                  {interests.map(({ label, Icon }) => (
                    <li key={label} className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background/80 px-3 py-1.5 text-xs text-foreground sm:text-sm">
                      <Icon className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <div className="px-5 py-5 sm:px-8">
          <ThemeArt dark={dividerMountainNight} light={dividerMountainDay} className="mx-auto aspect-[100/7] w-full max-w-4xl" />
        </div>

        {/* Projects */}
        <section id="projects" className="mx-auto w-full max-w-7xl scroll-mt-20 px-5 pt-16 pb-8 sm:px-8 sm:pt-20 sm:pb-10">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className={eyebrow}>What I've built</p>
              <h2 className={`${heading} mt-2 flex flex-wrap items-center gap-x-3`}>
                <span>Selected projects</span>
                <ThemeArt dark={bellNight} light={bellDay} className="h-12 w-10 shrink-0 sm:h-14 sm:w-12" />
              </h2>
            </div>
          </div>
          <div className="mt-8 space-y-5">
            {featuredProjects.map((p) => (
              <ProjectCard key={p.title} p={p} n={allProjects.indexOf(p) + 1} featured onOpenDemo={setExpandedDemo} />
            ))}
            <div className="grid gap-5 sm:grid-cols-2">
              {sideBySideProjects.map((p) => (
                <ProjectCard key={p.title} p={p} n={allProjects.indexOf(p) + 1} onOpenDemo={setExpandedDemo} />
              ))}
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {otherProjects.map((p) => (
                <ProjectCard key={p.title} p={p} n={allProjects.indexOf(p) + 1} onOpenDemo={setExpandedDemo} />
              ))}
            </div>
            {researchProjects.map((p) => (
              <ProjectCard key={p.title} p={p} n={allProjects.indexOf(p) + 1} wide onOpenDemo={setExpandedDemo} />
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-4 rounded-xl border border-primary/70 bg-primary/10 p-6 ring-2 ring-primary/30 shadow-lg shadow-primary/10 sm:flex-row sm:items-center sm:gap-6 sm:p-8">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-primary/70 bg-primary/10"><Trophy className="h-6 w-6 text-primary" aria-hidden="true" /></span>
            <div className="min-w-0">
              <h3 className="font-display text-2xl uppercase tracking-wide text-primary">{hackathon.title}</h3>
              <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">{hackathon.event}</p>
            </div>
            <p className="text-base leading-relaxed text-secondary-foreground sm:ml-auto sm:max-w-sm sm:text-lg">{hackathon.text}</p>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="mx-auto w-full max-w-6xl scroll-mt-20 px-5 pt-8 pb-16 sm:pt-10 sm:pb-20">
          <p className={eyebrow}>Where I've been</p>
          <h2 className={`${heading} mt-2 flex items-center gap-3`}>
            <span>Experience</span>
            <span aria-hidden="true" className="experience-blossom">✿</span>
          </h2>
          <div className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {Object.entries(experience).map(([group, items]) => (
              <div key={group} className="flex flex-col">
                <h3 className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-primary">{group}</h3>
                <ol className="space-y-6 border-l border-input pl-6 md:flex md:flex-1 md:flex-col md:justify-between md:space-y-0">
                  {items.map((e) => (
                    <li key={e.role + e.org} className="relative">
                      <span aria-hidden="true" className="absolute -left-[32px] top-1 h-3.5 w-3.5 rounded-full border border-primary bg-primary" />
                      <p className="font-semibold">{e.role}</p>
                      {e.org && <p className="text-sm text-muted-foreground">{e.org}</p>}
                      {e.when && <p className="mt-1 font-mono text-[0.7rem] uppercase tracking-wider text-muted-foreground">{e.when}</p>}
                    </li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </section>

        <div className="bg-card px-5 pt-5 sm:px-8">
          <ThemeArt dark={dividerTwoNight} light={dividerTwoDay} className="mx-auto aspect-[100/7] w-full max-w-4xl" />
        </div>

        {/* Skills */}
        <section id="skills" className="scroll-mt-20 bg-card">
          <div className="mx-auto grid w-full max-w-screen-2xl items-stretch gap-6 px-5 pt-12 pb-8 sm:px-8 sm:pt-14 sm:pb-10 lg:grid-cols-[1.4fr_1fr]">
            <div className="rounded-xl border border-border bg-background p-5 sm:p-7">
              <p className={eyebrow}>Toolbox</p>
              <h2 className={`${heading} mt-2`}>Technical skills</h2>
              <dl className="mt-8 space-y-8">
                {Object.entries(technicalSkills).map(([k, v]) => (
                  <div key={k}><dt className="mb-2.5 text-sm font-semibold">{k}</dt><dd><Tags tags={v} className="gap-y-3" /></dd></div>
                ))}
              </dl>
            </div>
            <div className="rounded-xl border border-border bg-background p-5 sm:p-7">
              <p className={eyebrow}>How I work</p>
              <h2 className={`${heading} mt-2`}>Soft skills</h2>
              <ul className="mt-8 space-y-2.5">
                {softSkills.map((s) => (
                  <li key={s} className="flex items-start gap-3 rounded-lg border border-border bg-card px-3 py-2.5 text-sm leading-relaxed sm:text-base">
                    <Spark /> {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
        <div className="bg-card px-5 py-5 sm:px-8">
          <ThemeArt dark={dividerTwoNight} light={dividerTwoDay} className="mx-auto aspect-[100/7] w-full max-w-4xl" />
        </div>
      </main>

      <dialog
        ref={demoDialogRef}
        aria-label={expandedDemo ? `${expandedDemo.title} demo` : "Project demo"}
        onCancel={(event) => {
          event.preventDefault();
          setExpandedDemo(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.preventDefault();
            setExpandedDemo(null);
          }
        }}
        onClose={() => setExpandedDemo(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="fixed inset-0 m-auto max-h-[90vh] w-[min(94vw,960px)] max-w-none overflow-hidden rounded-xl border border-primary/50 bg-card p-0 text-foreground shadow-2xl backdrop:bg-background/80 backdrop:backdrop-blur-sm"
      >
        {expandedDemo && (
          <div>
            <div className="flex items-center justify-between gap-4 border-b border-border p-4 sm:px-5">
              <div>
                <p className={eyebrow}>Project demo</p>
                <h2 className="mt-1 font-display text-xl uppercase tracking-wide">{expandedDemo.title}</h2>
              </div>
              <button
                type="button"
                onClick={() => demoDialogRef.current?.close()}
                aria-label={`Close ${expandedDemo.title} demo`}
                className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border bg-background text-foreground transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid max-h-[75vh] place-items-center bg-black">
              <video
                key={expandedDemo.video}
                src={expandedDemo.video}
                aria-label={`${expandedDemo.title} demo`}
                controls
                preload="metadata"
                playsInline
                className="block max-h-[75vh] max-w-full w-auto object-contain"
              />
            </div>
          </div>
        )}
      </dialog>

      {/* Contact */}
      <footer id="contact" className="mx-auto w-full max-w-screen-2xl scroll-mt-20 px-5 pb-2 pt-10 sm:px-8 sm:pb-3 sm:pt-12">
        <div className="grid gap-8 text-left md:grid-cols-2 md:gap-16">
          <div>
            <h2 className="font-display text-3xl uppercase tracking-wide sm:text-4xl">Let's work<br />together <Spark /></h2>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-muted-foreground sm:text-sm">I'm looking for internship and junior developer roles. Email is the quickest way to reach me.</p>
          </div>
          <ul className="space-y-4 md:mr-12 md:justify-self-end">
            {[
              { Icon: Mail, text: profile.email, href: `mailto:${profile.email}` },
              { Icon: Linkedin, text: "LinkedIn", href: profile.linkedin },
              { Icon: Github, text: "GitHub", href: profile.github },
            ].map(({ Icon, text, href }) => (
              <li key={text}>
                <a href={href} target={href.startsWith("mailto") ? undefined : "_blank"} rel="noopener" className="group flex items-center gap-3 break-all text-xs sm:text-sm">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-primary/60 transition-colors group-hover:bg-accent"><Icon className="h-4 w-4 text-primary" aria-hidden="true" /></span>
                  <span className="underline-offset-4 group-hover:underline">{text}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-8 border-t border-border pt-4 font-mono text-[0.65rem] uppercase tracking-wider text-muted-foreground">
          © 2026 Sara Mohammedi
        </p>
      </footer>
    </div>
  );
}