import { brandNames } from "@/lib/site-config";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

export function BrandsSection() {
  const items = [...brandNames, ...brandNames];

  return (
    <section id="brands" className="section-shell" aria-labelledby="brands-title">
      <SectionHeader
        label="Trusted By"
        title="Brand Collaborations"
        headline="Collaborated with leading tech brands to build and scale products worldwide."
      />

      <Reveal>
        <div
          className="overflow-hidden py-8 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]"
          aria-hidden="true"
        >
          <div className="marquee-track flex w-max items-center gap-12">
            {items.map((brand, i) => (
              <span key={`${brand}-${i}`} className="flex items-center gap-12">
                <span className="whitespace-nowrap font-display text-2xl font-semibold text-foreground/30 transition-opacity hover:opacity-100">
                  {brand}
                </span>
                <span className="text-xl text-border">·</span>
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
