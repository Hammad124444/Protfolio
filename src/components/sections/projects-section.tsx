import { projects } from "@/data/projects";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

export function ProjectsSection() {
  return (
    <section id="projects" className="section-shell" aria-labelledby="projects-title">
      <SectionHeader
        label="Hand-Coded Work"
        title="Projects"
        headline="Real projects I built from scratch — full-stack apps, smart contracts, and decentralized systems."
      />

      <div className="grid gap-6 sm:grid-cols-2">
        {projects.map((project) => (
          <Reveal key={project.id}>
            <article className="card-surface">
              <div className="p-7">
                <h4 className="mb-2 font-display text-lg font-semibold">{project.title}</h4>
                <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                  {project.description}
                </p>
                <div className="mb-5 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="pill-tag border border-border">
                      {tag}
                    </span>
                  ))}
                </div>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all hover:gap-2.5"
                  >
                    View Project →
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
