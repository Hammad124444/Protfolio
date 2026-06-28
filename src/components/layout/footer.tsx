import Link from "next/link";
import { profile } from "@/data/profile";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-3 border-t border-border px-6 py-12 sm:flex-row sm:px-10">
      <p className="text-sm text-muted-foreground">
        &copy; {year} {profile.name}. Built with ❤️
      </p>
      <Link
        href="#hero"
        className="text-sm font-medium text-foreground transition-opacity hover:opacity-70"
      >
        Back to top ↑
      </Link>
    </footer>
  );
}
