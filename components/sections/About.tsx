import { Briefcase, GraduationCap } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { aboutContent } from "@/data/portfolio";

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-border-subtle/70 bg-bg-secondary/35"
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Editorial narrative */}
          <div className="lg:col-span-7">
            <SectionHeading
              id="about-heading"
              eyebrow={aboutContent.eyebrow}
              title={aboutContent.title}
            />

            <div className="space-y-4 text-base leading-relaxed text-text-muted">
              {aboutContent.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Credentials ledger */}
          <div className="lg:col-span-5 lg:pt-2">
            <div className="rounded-xl border border-border-subtle/80 bg-bg-secondary/80 p-6">
              <p className="mb-6 font-mono text-xs uppercase tracking-widest text-accent-primary">
                Experience &amp; Education
              </p>

              <ol className="relative space-y-6 border-l border-border-subtle pl-6">
                {aboutContent.credentials.map((item) => {
                  const Icon =
                    item.category === "Experience" ? Briefcase : GraduationCap;
                  return (
                    <li key={item.title} className="relative">
                      <span
                        aria-hidden="true"
                        className="absolute -left-[33px] top-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-border-subtle bg-bg-main text-accent-primary"
                      >
                        <Icon className="h-2.5 w-2.5" />
                      </span>

                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="text-sm font-semibold text-text-main">
                          {item.title}
                        </h3>
                        <span className="rounded border border-accent-primary/30 bg-accent-primary/10 px-2 py-0.5 font-mono text-[11px] font-medium text-accent-primary">
                          {item.metric}
                        </span>
                      </div>

                      <p className="mt-1 text-xs text-text-muted">
                        {item.organization}
                      </p>

                      {item.tags && item.tags.length > 0 ? (
                        <ul className="mt-3 flex flex-wrap gap-1.5">
                          {item.tags.map((tag) => (
                            <li
                              key={tag}
                              className="rounded border border-border-subtle/80 bg-bg-main/70 px-2 py-0.5 font-mono text-[11px] text-text-main"
                            >
                              {tag}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </li>
                  );
                })}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
