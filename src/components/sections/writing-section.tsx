import { writingPost } from "@/data/content";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

export function WritingSection() {
  return (
    <section id="writing" className="section-shell" aria-labelledby="writing-title">
      <SectionHeader
        label="Technical Writing"
        title="I Can Write Too"
        headline="In-depth technical articles on smart contracts, full-stack development, and system design."
      />

      <Reveal>
        <article className="card-surface overflow-hidden">
          <div className="p-8">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              <span className="h-2 w-2 rounded-full bg-primary" />
              {writingPost.platform} · {writingPost.date}
            </div>
            <h3 className="mb-3 font-display text-2xl font-bold tracking-tight">
              {writingPost.title}
            </h3>
            <p className="mb-5 max-w-3xl text-sm leading-relaxed text-muted-foreground">
              {writingPost.description}
            </p>
            <div className="mb-6 flex flex-wrap gap-1.5">
              {writingPost.tags.map((tag) => (
                <span key={tag} className="pill-tag border border-border">
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-border pt-5">
              <div className="flex flex-wrap items-center gap-2 text-sm font-medium text-muted-foreground">
                {writingPost.stats.map((stat, i) => (
                  <span key={stat} className="flex items-center gap-2">
                    {i > 0 && <span>·</span>}
                    {stat}
                  </span>
                ))}
              </div>
              <a
                href={writingPost.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold transition-all hover:gap-2.5"
              >
                {writingPost.linkLabel}
              </a>
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
