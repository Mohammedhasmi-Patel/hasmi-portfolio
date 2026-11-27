import {
  ArrowRight,
  Code2,
  Database,
  Download,
  GraduationCap,
  Layers,
  MapPin,
  Server,
  Terminal,
} from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { SocialIcon } from "@/components/ui/SocialIcon";
import { heroContent, siteConfig, socialLinks } from "@/data/portfolio";

const architecturePillars = [
  {
    icon: Server,
    title: "Backend & APIs",
    detail: "RESTful services, authentication, and clean domain logic with PHP/Laravel and ASP.NET Core.",
  },
  {
    icon: Code2,
    title: "Frontend Engineering",
    detail: "Type-safe, responsive interfaces in React, Next.js, TypeScript, and Tailwind CSS.",
  },
  {
    icon: Database,
    title: "Data & Architecture",
    detail: "Relational modeling across PostgreSQL, SQL Server, and MySQL with maintainable structure.",
  },
];

const stackSpec = [
  { key: "backend", values: ["C#", "ASP.NET Core"] },
  { key: "frontend", values: ["React", "Next.js", "TypeScript", "Tailwind CSS"] },
  { key: "databases", values: ["SQL Server", "Redis"] },
];

export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-border-subtle/70"
    >
      {/* Subtle architectural grid backdrop */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_20%,#000_40%,transparent_100%)]"
      />

      {/* Restrained ambient dual-accent glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[44rem] -translate-x-1/2 rounded-full bg-gradient-to-r from-accent-secondary/15 via-accent-primary/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Typography-led intro */}
          <div className="animate-fade-up lg:col-span-7">
            <div className="mb-6 flex flex-wrap items-center gap-3 font-mono text-xs">
              <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-secondary/90 px-3 py-1 text-accent-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-primary" aria-hidden="true" />
                {heroContent.eyebrow}
              </span>
              <span className="inline-flex items-center gap-1.5 text-text-muted">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {heroContent.location}
              </span>
            </div>

            <p className="mb-3 font-mono text-sm tracking-wide text-text-muted">
              <span className="text-accent-primary">~/</span>
              {heroContent.name}
            </p>

            <h1
              id="hero-heading"
              className="text-3xl font-semibold tracking-tight text-text-main sm:text-5xl sm:leading-[1.12]"
            >
              Building practical software solutions with{" "}
              <span className="text-accent-primary">clean code</span> and
              thoughtful engineering.
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
              {heroContent.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <ButtonLink
                href={heroContent.primaryCta.href}
                variant="primary"
                className="group"
              >
                {heroContent.primaryCta.label}
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </ButtonLink>

              <ButtonLink href={heroContent.secondaryCta.href} variant="secondary">
                {heroContent.secondaryCta.label}
              </ButtonLink>

              {siteConfig.resumeUrl ? (
                <ButtonLink href={siteConfig.resumeUrl} variant="ghost" download>
                  <Download className="h-4 w-4" aria-hidden="true" />
                  Resume
                </ButtonLink>
              ) : null}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 font-mono text-xs text-text-muted transition-colors hover:text-accent-primary"
                >
                  <SocialIcon platform={social.platform} className="h-4 w-4" />
                  <span>{social.label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Right column: Developer system profile panel */}
          <div className="animate-fade-up-delay lg:col-span-5">
            <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary/90 shadow-lg shadow-border-subtle/20">
              {/* Panel header */}
              <div className="flex items-center justify-between border-b border-border-subtle/80 bg-bg-main/60 px-4 py-3">
                <div className="flex items-center gap-2 font-mono text-xs text-text-muted">
                  <Terminal className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                  <span>developer.spec.ts</span>
                </div>
                <span className="rounded border border-accent-secondary/50 bg-accent-secondary/15 px-2 py-0.5 font-mono text-[11px] text-text-main">
                  .NET + React
                </span>
              </div>

              {/* Spec rows */}
              <div className="divide-y divide-border-subtle/60 px-4 py-2">
                {stackSpec.map((group) => (
                  <div key={group.key} className="py-3.5">
                    <p className="mb-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      {group.key}
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {group.values.map((item) => (
                        <span
                          key={item}
                          className="rounded-md border border-border-subtle/80 bg-bg-main/70 px-2.5 py-1 font-mono text-xs text-text-main"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}

                <div className="py-3.5">
                  <p className="mb-1.5 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                    current_focus
                  </p>
                  <p className="flex items-center gap-2 text-sm text-text-main">
                    <Layers className="h-4 w-4 shrink-0 text-accent-primary" aria-hidden="true" />
                    Clean Architecture &amp; Maintainable APIs
                  </p>
                </div>
              </div>

              {/* Panel footer */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border-subtle/80 bg-bg-main/50 px-4 py-3 font-mono text-xs text-text-muted">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-3.5 w-3.5 text-accent-primary" aria-hidden="true" />
                  MCA (8.8) · B.Sc. Math (9.45)
                </span>
                <span className="text-accent-primary">Surat, IN</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 3-column engineering pillars */}
        <div className="mt-16 grid gap-4 sm:grid-cols-3">
          {architecturePillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div
                key={pillar.title}
                className="group rounded-lg border border-border-subtle/80 bg-bg-secondary/60 p-5 transition-colors duration-150 hover:border-accent-primary/50"
              >
                <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-md border border-border-subtle bg-bg-main text-accent-primary transition-colors group-hover:border-accent-primary/40">
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </div>
                <h2 className="text-sm font-semibold text-text-main">
                  {pillar.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-text-muted">
                  {pillar.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
