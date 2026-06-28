import { profile } from "@/data/profile";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";
import { renderParagraph } from "@/lib/render-paragraph";

export function AboutSection() {
  return (
    <section id="about" className="section-shell" aria-labelledby="about-title">
      <SectionHeader
        label="Who I Am"
        title="About Me"
        headline={profile.aboutHeadline}
      />

      <div className="grid gap-12">
        <Reveal>
          <div className="space-y-5 text-muted-foreground">
            {profile.aboutParagraphs.map((para) => (
              <p key={para.text.slice(0, 30)}>
                {renderParagraph(para.text, para.boldParts)}
              </p>
            ))}
            <div className="flex flex-wrap gap-2.5 pt-4">
              {profile.skillTags.map((tag) => (
                <span key={tag} className="skill-tag">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profile.highlights.map((item) => (
            <Reveal key={item.title}>
              <div className="card-surface p-6">
                <div className="mb-3 text-2xl">{item.icon}</div>
                <h4 className="mb-1.5 text-[0.95rem] font-semibold">{item.title}</h4>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
