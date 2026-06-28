import { profile } from "@/data/profile";
import { Reveal } from "@/components/ui/reveal";

export function OpenToWorkSection() {
  return (
    <section id="open-to-work" className="section-shell">
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-foreground p-10 text-background sm:p-16">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-[400px] w-[400px] rounded-full bg-primary opacity-[0.08]"
            aria-hidden="true"
          />
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-white/50">
            {profile.availableLabel}
          </p>
          <h2 className="mb-6 font-display text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s build something
            <br />
            great together.
          </h2>
          <div className="mb-8 flex flex-wrap gap-2.5">
            {profile.openToWorkRoles.map((role) => (
              <span
                key={role}
                className="rounded-full border border-white/20 px-4 py-2 text-sm font-medium text-white/80 transition-all hover:border-primary hover:bg-primary hover:text-white"
              >
                {role}
              </span>
            ))}
          </div>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(153,102,255,0.4)]"
          >
            Reach Out →
          </a>
        </div>
      </Reveal>
    </section>
  );
}
