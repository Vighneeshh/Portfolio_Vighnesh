import { motion } from "framer-motion";
import { FiBriefcase, FiAward, FiCalendar, FiMapPin } from "react-icons/fi";
import { portfolio } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { slideUp, viewport } from "@/lib/animations";

export function Experience() {
  const { experience, leadership, sections } = portfolio;

  return (
    <section id="experience" className="relative px-6 py-32 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={sections.experience.eyebrow}
          title={sections.experience.title}
          description={sections.experience.description}
        />

        <div className="space-y-8">
          {experience.map((item, idx) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              variants={slideUp}
              initial="hidden"
              whileInView="show"
              viewport={viewport}
              transition={{ delay: idx * 0.1 } as never}
              className="group relative overflow-hidden rounded-3xl p-8 glass-card sm:p-10"
            >
              <div
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                style={{ background: "oklch(0.55 0.22 350 / 0.35)" }}
              />

              <div className="relative">
                <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 md:flex-row md:items-start">
                  <div className="flex items-start gap-4">
                    <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border bg-card text-accent">
                      <FiBriefcase size={22} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="font-display text-2xl font-semibold text-foreground">
                          {item.company}
                        </h3>
                        {item.badge && (
                          <span className="rounded-full border border-accent/40 bg-accent/15 px-3 py-0.5 text-xs font-medium text-foreground">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 font-display text-base font-medium text-accent">
                        {item.role}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-wider text-muted-foreground md:flex-col md:items-end md:gap-1.5">
                    <span className="inline-flex items-center gap-1.5">
                      <FiCalendar size={13} className="text-accent" />
                      {item.period}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <FiMapPin size={13} className="text-accent" />
                      {item.location}
                    </span>
                  </div>
                </div>

                {item.summary && (
                  <p className="mt-6 text-sm leading-relaxed text-foreground/90 sm:text-base">
                    {item.summary}
                  </p>
                )}

                <ul className="mt-6 space-y-3.5">
                  {item.highlights.map((h) => (
                    <li
                      key={h.label}
                      className="flex items-start gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>
                        <strong className="font-medium text-foreground">{h.label}:</strong>{" "}
                        {h.detail}
                      </span>
                    </li>
                  ))}
                </ul>

                {item.techStack.length > 0 && (
                  <ul className="mt-7 flex flex-wrap gap-2 border-t border-border pt-6">
                    {item.techStack.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-full border border-border bg-secondary px-3 py-1 text-xs text-foreground/85"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </motion.article>
          ))}
        </div>

        {/* Leadership / Positions of Responsibility */}
        {leadership.length > 0 && (
          <div className="mt-12">
            <h3 className="mb-6 font-display text-xs uppercase tracking-[0.28em] text-accent">
              {sections.experience.leadershipLabel}
            </h3>
            <div className="grid gap-6 md:grid-cols-2">
              {leadership.map((role, idx) => (
                <motion.div
                  key={`${role.organization}-${role.role}`}
                  variants={slideUp}
                  initial="hidden"
                  whileInView="show"
                  viewport={viewport}
                  transition={{ delay: idx * 0.1 } as never}
                  className="rounded-3xl p-7 glass-card"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-card text-accent">
                        <FiAward size={18} />
                      </div>
                      <div>
                        <h4 className="font-display text-lg font-semibold text-foreground">
                          {role.role}
                        </h4>
                        <p className="text-sm text-accent">{role.organization}</p>
                      </div>
                    </div>
                    <span className="shrink-0 text-xs uppercase tracking-wider text-muted-foreground">
                      {role.period}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                    {role.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
