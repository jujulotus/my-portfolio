import { ArrowDown, ArrowUpRight, Flower2, Mail } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

// Replace the sample content and contact address with your own details.
const portfolio = {
  email: "jujulotus.g@gmail.com",
  intro: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur vitae nunc sed velit dignissim sodales. A little curiosity, a lot of possibilities.",
};

// Career history from INFO.md, translated into English.
const experience = [
  {
    role: "Data Analyst",
    location: "São Paulo, Brazil · Hybrid",
    start: "2025-11",
    startLabel: "Nov 2025",
    end: null,
    endLabel: "Present",
    skills: ["SQL Server", "Microsoft Excel", "OracleDB", "Windows Server"],
  },
  {
    role: "Mid-level Software Developer",
    location: "Rio de Janeiro, Brazil · Remote",
    start: "2023-10",
    startLabel: "Oct 2023",
    end: "2025-11",
    endLabel: "Nov 2025",
    skills: ["Full Stack Development", "Next.js", "TypeScript", "Node.js", "Python", "SQL Server","Git", "Figma", "Windows Server"],
  },
  {
    role: "Junior Software Developer",
    location: "Rio de Janeiro, Brazil · Remote",
    start: "2021-10",
    startLabel: "Oct 2021",
    end: "2023-10",
    endLabel: "Oct 2023",
    skills: ["Front End Development", "Next.js", "TypeScript", "SQL Server", "Figma", "Git", "Windows Server"],
  },
];

// Academic information from INFO.md, translated into English.
const education = [
  {
    institution: "Fundação Getulio Vargas (FGV)",
    program: "Systems Analysis and Development",
    level: "Higher Education",
    start: "2026-01",
    startLabel: "Jan 2026",
    end: "2028-07",
    endLabel: "Jul 2028",
  },
];

export default function Home() {
  return (
    <div id="top" className="mx-auto w-full max-w-3xl px-6 sm:px-10">
      <a href="#main" className="sr-only fixed left-4 top-4 z-50 rounded-md bg-background p-3 focus:not-sr-only">Skip to content</a>
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 border-b border-border py-7">
        <a href="#top" aria-label="Marina Lotus home" className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
          <Flower2 className="size-5 text-primary" strokeWidth={1.5} aria-hidden="true" />
          <span>marina lotus<span className="text-primary">.</span></span>
        </a>
        <div className="flex items-center gap-2 sm:gap-4">
        <nav aria-label="Main navigation" className="flex gap-3 text-xs text-muted-foreground sm:gap-7 sm:text-sm">
          <a className="nav-link" href="#work">Work</a>
          <a className="nav-link" href="#education">Education</a>
          <a className="nav-link" href="#contact">Contact</a>
        </nav>
        <ThemeToggle />
        </div>
      </header>

      <main id="main">
        <section aria-labelledby="intro-title" className="pb-20 pt-20 sm:pb-24 sm:pt-24">
          {/* <div className="mb-7 flex items-center gap-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted-foreground">
            <span className="size-1.5 rounded-full bg-primary" /> Developer mind. Data curiosity.
          </div> */}
          <h1 id="intro-title" className="text-5xl font-medium leading-[1.12] tracking-[-0.055em] sm:text-6xl">Hi, I’m Marina Lotus<span className="text-primary">.</span></h1>
          <p className="mt-6 text-xl leading-relaxed tracking-tight sm:text-2xl">Full stack developer.<br /><span className="text-muted-foreground">Currently exploring the world of data.</span></p>
          <p className="mt-5 max-w-lg text-sm leading-7 text-muted-foreground">{portfolio.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild className="h-10 rounded-md px-5"><a href="#work">Explore my work <ArrowDown className="ml-1 size-4" /></a></Button>
            <Button asChild variant="outline" className="h-10 rounded-md bg-transparent px-5"><a href="#contact">Let’s talk <ArrowUpRight className="ml-1 size-4" /></a></Button>
          </div>
          <p className="mt-7 text-xs leading-6 text-muted-foreground">
            Fluent in English and Portuguese, with basic proficiency in French.
          </p>
        </section>

        <section id="work" aria-labelledby="work-title" className="section-block">
          <div className="mb-8">
            <p className="eyebrow">01 / Selected work</p>
            <h2 id="work-title" className="section-title">My career so far.</h2>
          </div>
          <ol aria-label="Career history">
            {experience.map((job) => (
              <li
                key={job.start}
                className="relative pb-9 pl-7 last:pb-0 before:absolute before:bottom-0 before:left-[5px] before:top-3 before:w-px before:bg-border last:before:hidden sm:pl-8"
              >
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-1.5 size-[11px] rounded-full border-2 ${job.end === null ? "border-primary bg-primary" : "border-muted-foreground bg-background"}`}
                />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-base font-medium tracking-tight">{job.role}</h3>
                  <p className="shrink-0 text-xs leading-6 text-muted-foreground">
                    <time dateTime={job.start}>{job.startLabel}</time>
                    {" – "}
                    {job.end ? <time dateTime={job.end}>{job.endLabel}</time> : job.endLabel}
                  </p>
                </div>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{job.location}</p>
                {job.skills.length > 0 && (
                  <div className="mt-3 flex flex-wrap gap-2" aria-label={`${job.role} skills`}>
                    {job.skills.map((skill) => (
                      <Badge key={skill} variant="outline" className="rounded-md px-3 py-1 font-normal text-muted-foreground">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section id="education" aria-labelledby="education-title" className="section-block">
          <div className="mb-8">
            <p className="eyebrow">02 / Education</p>
            <h2 id="education-title" className="section-title">My academic journey.</h2>
          </div>
          <ol aria-label="Education history">
            {education.map((study) => (
              <li
                key={`${study.institution}-${study.start}`}
                className="relative pb-9 pl-7 last:pb-0 before:absolute before:bottom-0 before:left-[5px] before:top-3 before:w-px before:bg-border last:before:hidden sm:pl-8"
              >
                <span aria-hidden="true" className="absolute left-0 top-1.5 size-[11px] rounded-full border-2 border-primary bg-background" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                  <h3 className="text-base font-medium tracking-tight">{study.institution}</h3>
                  <p className="shrink-0 text-xs leading-6 text-muted-foreground">
                    <time dateTime={study.start}>{study.startLabel}</time>
                    {" – "}
                    <time dateTime={study.end}>{study.endLabel}</time>
                  </p>
                </div>
                <p className="mt-1 text-sm leading-6 text-muted-foreground">{study.program}</p>
                <p className="mt-1 text-xs leading-6 text-muted-foreground">{study.level}</p>
              </li>
            ))}
          </ol>
        </section>

        <section id="contact" aria-labelledby="contact-title" className="section-block pb-16">
          <p className="eyebrow">03 / Say hello</p>
          <h2 id="contact-title" className="section-title">Good things start with a conversation.</h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted-foreground">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Praesent commodo cursus magna, vel scelerisque nisl consectetur.</p>
          <Button asChild variant="link" className="mt-5 h-auto p-0 text-sm"><a href={`mailto:${portfolio.email}`}><Mail className="size-4" />{portfolio.email}<ArrowUpRight className="size-4" /></a></Button>
        </section>
      </main>
      <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-border py-6 text-[11px] text-muted-foreground"><p>© 2026 Marina Lotus</p><a href="#top" className="nav-link flex items-center gap-1">Back to top <ArrowUpRight className="size-3" /></a></footer>
    </div>
  );
}
