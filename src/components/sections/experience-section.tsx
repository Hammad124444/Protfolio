import { experiences } from "@/data/experience";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

export function ExperienceSection() {
  return (
    <section id="experience" className="section-shell" aria-labelledby="experience-title">
      <SectionHeader
        label="Where I've Worked"
        title="Experience"
        headline="Partnered with top tech companies to build scalable products and drive adoption."
      />

      <div className="flex flex-col gap-6">
        {experiences.map((exp) => (
          <Reveal key={exp.id}>
            <article className="card-surface grid gap-6 p-8 md:grid-cols-[200px_1fr]">
              <div className="text-sm text-muted-foreground">
                <span className="mb-1 block font-display text-base font-semibold text-foreground">
                  {exp.company}
                </span>
                {exp.meta}
              </div>
              <div>
                <h4 className="mb-2 font-semibold">{exp.position}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {exp.tags.map((tag) => (
                    <span key={tag} className="pill-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
