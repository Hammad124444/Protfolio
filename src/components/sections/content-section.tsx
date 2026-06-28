import { featuredContent } from "@/data/content";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

export function ContentSection() {
  return (
    <section id="content" className="section-shell" aria-labelledby="content-title">
      <SectionHeader
        label="Content I Create"
        title={featuredContent.title}
        headline={featuredContent.description}
        action={
          <a
            href={featuredContent.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary"
          >
            {featuredContent.ctaLabel}
          </a>
        }
      />

      <Reveal>
        <div className="overflow-hidden rounded-2xl border border-border bg-black">
          <div className="flex aspect-video items-center justify-center bg-gradient-to-br from-[#1a1a1a] to-[#2d1b69]">
            <div className="text-center">
              <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/20">
                <svg
                  className="ml-1 h-7 w-7 text-primary"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
              <p className="text-sm text-white/60">Featured technical demo</p>
              <p className="mt-1 text-xs text-white/40">
                Replace with your video URL in src/data/content.ts
              </p>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
