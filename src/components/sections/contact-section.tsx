"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { profile } from "@/data/profile";
import { contactFormSchema, type ContactFormValues } from "@/lib/validations";
import { SectionHeader } from "@/components/ui/section-header";
import { Reveal } from "@/components/ui/reveal";

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
  });

  const onSubmit = async (data: ContactFormValues) => {
    setStatus("loading");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!response.ok) throw new Error("Failed");
      setStatus("success");
      reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="section-shell" aria-labelledby="contact-title">
      <SectionHeader
        label="Get in Touch"
        title="Contact"
        headline="Have a role, project, or collaboration in mind? I'd love to hear from you."
      />

      <div className="grid gap-16 lg:grid-cols-2">
        <Reveal>
          <div>
            <h3 className="mb-4 font-display text-2xl font-semibold">
              Let&apos;s connect and create
              <br />
              something awesome.
            </h3>
            <p className="mb-8 text-muted-foreground">{profile.contactDescription}</p>
            <a
              href={`mailto:${profile.email}`}
              className="inline-block border-b-2 border-primary pb-0.5 text-lg font-semibold transition-colors hover:border-primary/70"
            >
              {profile.email}
            </a>

            <div className="mt-8 grid gap-3 sm:grid-cols-2">
              {profile.socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-surface flex items-center gap-3 p-4"
                >
                  <span className="text-xl">{social.icon}</span>
                  <div>
                    <div className="text-sm font-medium">{social.name}</div>
                    <div className="text-xs text-muted-foreground">{social.handle}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal>
          <div className="card-surface p-8">
            <h4 className="mb-6 font-display text-lg font-semibold">Send me a message</h4>

            {status === "success" ? (
              <p className="py-8 text-center text-muted-foreground">
                Thank you! Your message has been sent. I&apos;ll get back to you soon.
              </p>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="mb-1.5 block text-xs font-semibold">
                      Name
                    </label>
                    <input
                      id="name"
                      className="w-full rounded-[10px] border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                      placeholder="Your name"
                      {...register("name")}
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs text-destructive">{errors.name.message}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="email" className="mb-1.5 block text-xs font-semibold">
                      Email
                    </label>
                    <input
                      id="email"
                      type="email"
                      className="w-full rounded-[10px] border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                      placeholder="you@example.com"
                      {...register("email")}
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-destructive">{errors.email.message}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="mb-1.5 block text-xs font-semibold">
                    Subject
                  </label>
                  <input
                    id="subject"
                    className="w-full rounded-[10px] border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                    placeholder="Project inquiry"
                    {...register("subject")}
                  />
                  {errors.subject && (
                    <p className="mt-1 text-xs text-destructive">{errors.subject.message}</p>
                  )}
                </div>

                <div>
                  <label htmlFor="message" className="mb-1.5 block text-xs font-semibold">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full resize-y rounded-[10px] border border-border bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                    placeholder="Tell me about your project..."
                    {...register("message")}
                  />
                  {errors.message && (
                    <p className="mt-1 text-xs text-destructive">{errors.message.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="mt-2 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:shadow-[0_6px_24px_rgba(153,102,255,0.3)] disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    "Send Message →"
                  )}
                </button>

                {status === "error" && (
                  <p className="text-sm text-destructive">
                    Something went wrong. Please try again or email directly.
                  </p>
                )}
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
