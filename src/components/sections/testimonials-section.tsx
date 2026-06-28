import Image from "next/image";
import { testimonial } from "@/data/testimonials";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

export function TestimonialsSection() {
  return (
    <section id="testimonial" className="section-shell" aria-labelledby="testimonial-title">
      <SectionHeader
        label="What Others Say"
        title="Testimonial"
        headline="Hear from the people I've worked with on products and engineering teams."
      />

      <Reveal>
        <article className="card-surface relative max-w-[800px] rounded-[20px] p-12">
          <div className="mb-8">
            <svg
              className="mb-4 block"
              width="40"
              height="40"
              viewBox="0 0 24 24"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M11 7H7a4 4 0 0 0-4 4v1a3 3 0 0 0 3 3h1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2H6a1 1 0 1 0 0 2h1a4 4 0 0 0 4-4v-9a4 4 0 0 0-4-4H7zm10 0h-4a4 4 0 0 0-4 4v1a3 3 0 0 0 3 3h1a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-1a1 1 0 1 0 0 2h1a4 4 0 0 0 4-4v-9a4 4 0 0 0-4-4h0z"
                fill="hsl(var(--highlight))"
                opacity="0.2"
              />
            </svg>
            <p className="font-display text-lg italic leading-[1.85]">{testimonial.quote}</p>
          </div>

          <div className="flex items-center gap-4 border-t border-border pt-6">
            <div className="relative h-[52px] w-[52px] shrink-0 overflow-hidden rounded-full border-2 border-border">
              <Image
                src={testimonial.avatar}
                alt={testimonial.name}
                fill
                className="object-cover"
              />
            </div>
            <div>
              <h4 className="text-[0.95rem] font-semibold">{testimonial.name}</h4>
              <p className="text-sm text-muted-foreground">{testimonial.role}</p>
              {testimonial.linkUrl && (
                <a
                  href={testimonial.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-primary transition-opacity hover:opacity-70"
                >
                  {testimonial.linkLabel}
                </a>
              )}
            </div>
          </div>
        </article>
      </Reveal>
    </section>
  );
}
