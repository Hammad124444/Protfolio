"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { navLinks } from "@/lib/site-config";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";
import { useScroll } from "@/hooks/use-scroll";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const scrolled = useScroll({ threshold: 20 });

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b bg-[#FAFAF9]/85 backdrop-blur-xl transition-all duration-300",
        scrolled ? "border-border py-3.5" : "border-transparent py-5",
      )}
    >
      <nav
        className="mx-auto flex max-w-[1200px] items-center justify-between px-6 sm:px-10"
        aria-label="Main navigation"
      >
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-bold tracking-tight">
          <div className="relative h-[34px] w-[34px] overflow-hidden rounded-full border-2 border-border transition-colors hover:border-primary">
            <Image
              src={profile.avatar}
              alt={profile.name}
              fill
              className="object-cover"
            />
          </div>
          {profile.firstName}{" "}
          <span className="font-normal text-muted-foreground">{profile.lastName}</span>
        </Link>

        <div
          className={cn(
            "items-center gap-8 md:flex",
            mobileOpen
              ? "absolute left-0 right-0 top-full flex flex-col border-b border-border bg-background p-6 md:static md:flex-row md:border-0 md:p-0"
              : "hidden",
          )}
        >
          {navLinks.map((link) =>
            link.cta ? (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-foreground px-5 py-2 text-sm font-medium text-background transition-all hover:-translate-y-px hover:shadow-md"
              >
                {link.label}
              </a>
            ) : (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                {link.label}
              </a>
            ),
          )}
        </div>

        <button
          type="button"
          className="flex flex-col gap-1.5 p-2 md:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <span className="block h-0.5 w-[22px] bg-foreground" />
          <span className="block h-0.5 w-[22px] bg-foreground" />
          <span className="block h-0.5 w-[22px] bg-foreground" />
        </button>
      </nav>
    </header>
  );
}
