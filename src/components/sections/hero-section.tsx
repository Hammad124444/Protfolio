"use client";

import { profile } from "@/data/profile";

export function HeroSection() {
  const { headline } = profile;

  return (
    <section
      id="hero"
      className="mx-auto flex min-h-screen max-w-[1200px] items-center px-6 pb-16 pt-32 sm:px-10"
      aria-label="Hero"
    >
      <div className="w-full">
        <div className="hero-fade mb-6 inline-flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-muted-foreground [animation-delay:0.2s]">
          <span className="pulse-dot h-2 w-2 rounded-full bg-primary" />
          {profile.availableLabel}
        </div>

        <h1 className="hero-fade mb-6 font-display text-[clamp(2.8rem,6vw,5rem)] font-bold leading-[1.1] tracking-tight [animation-delay:0.35s]">
          {headline.line1}
          <br />
          {headline.line2Prefix}{" "}
          <span className="text-highlight">{headline.line2Highlight}</span>
          <br />
          {headline.line3}
        </h1>

        <p className="hero-fade mb-10 max-w-[580px] text-lg leading-relaxed text-muted-foreground [animation-delay:0.5s]">
          {profile.summary}
        </p>

        <div className="hero-fade mb-12 flex flex-wrap items-center gap-4 [animation-delay:0.65s]">
          <a href="#contact" className="btn-primary">
            Get in Touch →
          </a>
          <a href="#about" className="btn-secondary">
            About Me
          </a>
        </div>

        <div className="hero-fade flex flex-wrap gap-8 sm:gap-12 [animation-delay:0.8s]">
          {profile.stats.map((stat) => (
            <div key={stat.label}>
              <h3 className="font-display text-3xl font-bold tracking-tight">{stat.value}</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
