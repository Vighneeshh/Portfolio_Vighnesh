import { motion } from "framer-motion";
import { HiDocumentText, HiAcademicCap } from "react-icons/hi";
import { portfolio } from "@/config/portfolio";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { slideLeft, slideRight, viewport } from "@/lib/animations";

export function About() {
  const { personal, about, skills, fundamentals, sections } = portfolio;

  return (
    <section id="about" className="relative px-6 py-32 lg:px-10">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow={sections.about.eyebrow}
          title={sections.about.title}
        />

        <div className="grid gap-10 lg:grid-cols-5">
          <motion.div
            variants={slideLeft}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="space-y-6 lg:col-span-3"
          >
            {/* Education Card */}
            <div className="rounded-3xl p-8 glass-card">
              <div className="flex items-center gap-3">
                <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-border bg-card text-accent">
                  <HiAcademicCap size={20} />
                </div>
                <h3 className="font-display text-xs uppercase tracking-[0.25em] text-accent">
                  {sections.about.educationLabel}
                </h3>
              </div>

              <div className="mt-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                <div>
                  <h4 className="font-display text-xl font-semibold text-foreground">
                    {about.education.institution}
                  </h4>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {about.education.degree}
                  </p>
                </div>
                <div className="shrink-0 sm:text-right">
                  <span className="inline-block rounded-full border border-accent/40 bg-accent/15 px-3 py-0.5 text-xs font-medium text-foreground">
                    {about.education.score}
                  </span>
                  <div className="mt-1.5 text-xs uppercase tracking-wider text-muted-foreground">
                    {about.education.period}
                  </div>
                </div>
              </div>
            </div>

            {/* Bio Card */}
            <div className="rounded-3xl p-8 glass-card sm:p-10">
              <div className="space-y-5">
                {about.bio.map((para, i) => (
                  <p key={i} className="text-base leading-[1.8] text-muted-foreground">
                    {para}
                  </p>
                ))}
              </div>

              <a
                href={personal.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-primary-foreground transition-all hover:scale-[1.03]"
                style={{ boxShadow: "var(--shadow-glow)" }}
              >
                <HiDocumentText size={18} /> Preview Resume
              </a>
            </div>
          </motion.div>

          <motion.div
            variants={slideRight}
            initial="hidden"
            whileInView="show"
            viewport={viewport}
            className="space-y-6 lg:col-span-2"
          >
            <div className="rounded-3xl p-8 glass-card sm:p-10">
              <h3 className="font-display text-sm uppercase tracking-[0.25em] text-accent">
                {sections.about.skillsLabel}
              </h3>
              <ul className="mt-6 flex flex-wrap gap-2">
                {skills.map((skill, i) => (
                  <motion.li
                    key={skill}
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.025, duration: 0.4 }}
                    whileHover={{ y: -2 }}
                    className="rounded-full border border-border bg-secondary px-4 py-2 text-sm text-foreground/90 transition-colors hover:border-accent/50"
                  >
                    {skill}
                  </motion.li>
                ))}
              </ul>
            </div>

            {fundamentals.length > 0 && (
              <div className="rounded-3xl p-8 glass-card sm:p-10">
                <h3 className="font-display text-sm uppercase tracking-[0.25em] text-accent">
                  {sections.about.fundamentalsLabel}
                </h3>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {fundamentals.map((topic, i) => (
                    <motion.li
                      key={topic}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.03, duration: 0.4 }}
                      whileHover={{ y: -2 }}
                      className="rounded-full border border-border bg-card px-3.5 py-1.5 text-xs text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
                    >
                      {topic}
                    </motion.li>
                  ))}
                </ul>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
