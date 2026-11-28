import { motion } from "framer-motion";
import { FiBookOpen, FiGithub } from "react-icons/fi";
import { portfolio } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { slideUp, viewport } from "@/lib/animations";

export function Research() {
  const { research, sections } = portfolio;

  return (
    <section id="research" className="relative px-6 py-32 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={sections.research.eyebrow}
          title={sections.research.title}
          description={sections.research.description}
        />

        <div className="space-y-8">
          {research.map((paper, idx) => (
            <motion.article
              key={paper.title}
              variants={slideUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              transition={{ delay: idx * 0.1 } as never}
              className="group relative overflow-hidden rounded-3xl p-8 glass-card sm:p-10"
            >
              <div
                className="pointer-events-none absolute -left-24 -bottom-24 h-72 w-72 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "oklch(0.55 0.22 350 / 0.35)" }}
              />

              <div className="relative">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="inline-flex items-center gap-2.5 text-xs uppercase tracking-[0.25em] text-accent">
                    <FiBookOpen size={15} />
                    <span>{paper.venue}</span>
                  </div>
                  <span className="rounded-full border border-accent/40 bg-accent/15 px-3.5 py-1 text-xs font-medium text-foreground">
                    {paper.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl font-semibold leading-snug text-foreground sm:text-3xl">
                  {paper.title}
                </h3>

                <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {paper.summary}
                </p>

                {paper.metrics.length > 0 && (
                  <div className="mt-8 grid gap-4 sm:grid-cols-3">
                    {paper.metrics.map((m) => (
                      <div
                        key={m.label}
                        className="rounded-2xl border border-border bg-card/60 p-5"
                      >
                        <div className="font-display text-2xl font-bold text-gradient sm:text-3xl">
                          {m.value}
                        </div>
                        <div className="mt-1 text-xs uppercase tracking-wider text-muted-foreground">
                          {m.label}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-border pt-6">
                  <ul className="flex flex-wrap gap-2">
                    {paper.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-foreground/85"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>

                  {paper.githubUrl && (
                    <a
                      href={paper.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-4 py-2 text-xs font-medium transition-all hover:scale-105 hover:bg-secondary"
                    >
                      <FiGithub size={14} /> Repository
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
