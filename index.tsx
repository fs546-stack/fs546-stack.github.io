import { createFileRoute } from "@tanstack/react-router";
import { ArrowDown, ArrowUpRight, Download, Flower2, MapPin, UserPlus } from "lucide-react";
import headshotAsset from "@/assets/headshot.jpg.asset.json";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import { Button } from "@/components/ui/button";
import { ContactSection } from "@/components/ContactSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ResumeSection } from "@/components/ResumeSection";
import { downloadVCard, PROFILE } from "@/data/portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Fhameda Sultan — People, Data & Possibility" },
      {
        name: "description",
        content:
          "Meet Fhameda Sultan: Rutgers Honors College student connecting people, data, and healthcare through supply chain management and business analytics.",
      },
      { property: "og:title", content: "Fhameda Sultan — People, Data & Possibility" },
      {
        property: "og:description",
        content:
          "A personal look at Fhameda’s journey through Medtronic, Johnson & Johnson, mentorship, and healthcare operations.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioHome,
});

function PortfolioHome() {
  return (
    <div className="min-h-screen text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-4 px-6">
          <Button
            asChild
            variant="ghost"
            className="px-0 font-display text-lg font-bold hover:bg-transparent"
          >
            <a href="#top" aria-label="Fhameda Sultan, home">
              fs<span className="text-primary">✳</span>
            </a>
          </Button>
          <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-5">
            <Button asChild variant="ghost" size="sm">
              <a href="#experience">My journey</a>
            </Button>
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <a href="#contact">
                Say hello <ArrowUpRight />
              </a>
            </Button>
            <Button asChild variant="outline" size="sm" className="rounded-full">
              <a
                href={resumeAsset.url}
                target="_blank"
                rel="noopener noreferrer"
                download="Fhameda_Sultan_Resume.pdf"
              >
                Resume <Download />
              </a>
            </Button>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="portfolio-intro mx-auto max-w-6xl px-6">
          <div className="reveal-in">
            <p className="intro-greeting">
              <Flower2 className="h-5 w-5" /> A LITTLE INTRODUCTION
            </p>
            <h1 className="intro-name font-display">
              <span>{PROFILE.firstName}</span>
              <span>
                {PROFILE.lastName}
                <span className="inline! text-foreground">.</span>
              </span>
            </h1>
          </div>
          <figure className="intro-portrait reveal-in">
            <img
              src={headshotAsset.url}
              alt="Fhameda Sultan outdoors in a red polka-dot top"
              fetchPriority="high"
            />
            <figcaption className="portrait-note mt-2 text-center">hi, I’m Fhameda! ♡</figcaption>
          </figure>
          <div className="intro-story reveal-in">
            <h2 className="font-display text-2xl font-semibold leading-tight">
              People. Data. <span className="text-primary">Possibility.</span>
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
              I’m studying supply chain and business analytics at Rutgers Honors College. From
              healthcare operations to mentoring students, my work brings together numbers and the
              people behind them.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button asChild className="h-11 rounded-full px-5">
                <a href="#experience">
                  Follow my journey <ArrowDown />
                </a>
              </Button>
              <Button asChild variant="ghost" className="h-11">
                <a href="#contact">
                  Let’s connect <ArrowUpRight />
                </a>
              </Button>
            </div>
            <p className="mt-5 flex items-center gap-2 font-mono text-[11px] text-muted-foreground">
              <MapPin className="h-3.5 w-3.5" /> New Brunswick, NJ{" "}
              <span className="text-primary">/</span> Rutgers ’27
            </p>
          </div>
        </section>

        <div className="personal-strip">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-8 gap-y-3 px-6 py-5 font-display text-sm font-medium sm:text-base">
            <span>Creative.</span>
            <Flower2 className="h-5 w-5 text-primary" aria-hidden="true" />
            <span>Curious.</span>
            <Flower2 className="hidden h-5 w-5 text-primary sm:block" aria-hidden="true" />
            <span>Resilient.</span>
          </div>
        </div>

        <section
          aria-label="Impact highlights"
          className="mx-auto grid max-w-6xl grid-cols-2 gap-y-7 px-6 py-10 sm:grid-cols-4 sm:py-14"
        >
          {PROFILE.heroStats.map((stat) => (
            <div
              key={stat.label}
              className="border-l border-border px-4 first:border-l-0 first:pl-0 sm:px-6"
            >
              <p className="font-display text-3xl font-semibold text-primary sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-2 max-w-40 text-xs leading-relaxed text-muted-foreground">
                {stat.label}
              </p>
            </div>
          ))}
        </section>
        <ExperienceSection />
        <section
          className="border-y border-border bg-accent py-14 md:py-20"
          aria-labelledby="beyond-title"
        >
          <div className="mx-auto grid max-w-6xl gap-8 px-6 md:grid-cols-2 md:gap-16">
            <div>
              <p className="section-eyebrow mb-3">A little more about me</p>
              <h2 id="beyond-title" className="font-display text-3xl font-semibold md:text-4xl">
                More than
                <br />a spreadsheet.
              </h2>
              <p className="portrait-note mt-4">It’s the human side that matters.</p>
            </div>
            <div className="space-y-5 text-sm leading-relaxed text-foreground/85">
              <p>
                Alongside my double major, I’m pursuing a minor in Health Administration. My
                experience in a hospital lab and public health research keeps the people behind
                every process in focus.
              </p>
              <p>
                As a Lead Mentor at Rutgers Honors College, I support 50+ first-year students as
                they find their footing. Leadership, to me, is about helping other people move
                forward.
              </p>
              <div className="flex flex-wrap gap-2 border-t border-primary/20 pt-5 font-mono text-xs">
                <span>English</span>
                <span className="text-primary">/</span>
                <span>Bengali</span>
                <span className="text-primary">/</span>
                <span>Hindi</span>
                <span className="text-primary">/</span>
                <span>Urdu</span>
              </div>
            </div>
          </div>
        </section>
        <ResumeSection />
        <ContactSection />
      </main>
      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-7 text-xs text-muted-foreground">
          <span>© {new Date().getFullYear()} Fhameda Sultan</span>
          <span className="font-hand text-xl text-primary">Thanks for being here. ♡</span>
          <Button variant="ghost" size="sm" onClick={downloadVCard}>
            <UserPlus /> Save my contact
          </Button>
        </div>
      </footer>
    </div>
  );
}
