import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "The requested YouTube SEO tool or page could not be found on TubePilot AI.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="max-w-md space-y-5 p-8 rounded-2xl bg-[var(--color-paper-2)] border border-[var(--color-rule)]">
        <div className="inline-flex items-center justify-center px-3 py-1 rounded-full text-xs font-mono font-semibold bg-[var(--color-paper-3)] text-[var(--color-accent)] border border-[var(--color-rule)]">
          404 — Not Found
        </div>
        <h1 className="text-2xl font-bold text-[var(--color-ink)] tracking-tight">
          Page Not Found
        </h1>
        <p className="text-sm text-[var(--color-muted)] leading-relaxed">
          The page you are looking for does not exist or may have been moved. Explore our free YouTube SEO and creator research tools below.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--color-accent)] text-white hover:opacity-90 transition-opacity"
          >
            Back to Dashboard
          </Link>
          <Link
            href="/keywords"
            className="px-4 py-2 rounded-lg text-xs font-semibold bg-[var(--color-paper-3)] text-[var(--color-ink)] border border-[var(--color-rule)] hover:border-[var(--color-accent)] transition-colors"
          >
            Keyword Research
          </Link>
        </div>
      </div>
    </div>
  );
}
