import React from "react";
import Link from "next/link";
import { TOOL_SEO_DATA, type ToolSlug } from "@/lib/tool-seo-data";

interface ToolSeoContentProps {
  slug: ToolSlug;
}

export default function ToolSeoContent({ slug }: ToolSeoContentProps) {
  const data = TOOL_SEO_DATA[slug];
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://seo.freeyoutubetools.com";
  const pageUrl = `${siteUrl}/${data.slug}`;

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };

  const howToSchema = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: data.howToTitle,
    description: data.metaDescription,
    url: pageUrl,
    step: data.howToSteps.map((step, idx) => ({
      "@type": "HowToStep",
      position: idx + 1,
      name: step.name,
      text: step.text,
    })),
  };

  return (
    <section
      aria-labelledby={`seo-guide-${data.slug}`}
      className="mt-14 pt-10 border-t border-[var(--color-rule)] space-y-8 text-[var(--color-ink)]"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchema) }}
      />

      {/* Direct Answer Block (AEO) */}
      <div className="space-y-4">
        <h2
          id={`seo-guide-${data.slug}`}
          className="text-xl font-bold tracking-tight text-[var(--color-ink)]"
        >
          {data.whatIsTitle}
        </h2>
        <p className="p-4 rounded-xl bg-[var(--color-paper-2)] border-l-4 border-l-[var(--color-accent)] text-sm leading-relaxed text-[var(--color-ink)]">
          {data.directAnswer}
        </p>
        <div className="space-y-3 text-sm text-[var(--color-muted)] leading-relaxed">
          {data.methodology.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </div>

      {/* Step-by-Step Guide (HowTo) */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-[var(--color-ink)]">
          {data.howToTitle}
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {data.howToSteps.map((step, idx) => (
            <li
              key={idx}
              className="p-4 rounded-xl bg-[var(--color-paper-2)] border border-[var(--color-rule)] space-y-1.5"
            >
              <div className="text-xs font-mono font-semibold text-[var(--color-accent)]">
                Step {idx + 1}
              </div>
              <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                {step.name}
              </h3>
              <p className="text-xs text-[var(--color-muted)] leading-relaxed">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </div>

      {/* Tool-Specific FAQs */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-[var(--color-ink)]">
          Frequently Asked Questions — {data.name}
        </h2>
        <div className="space-y-3">
          {data.faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-[var(--color-paper-2)] border border-[var(--color-rule)] space-y-1.5"
            >
              <h3 className="text-sm font-semibold text-[var(--color-ink)]">
                {faq.question}
              </h3>
              <p className="text-xs sm:text-sm text-[var(--color-muted)] leading-relaxed">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Internal Linking to Related Tools */}
      <nav
        aria-label="Related YouTube SEO Tools"
        className="pt-4 flex flex-wrap items-center gap-2 text-xs text-[var(--color-muted)]"
      >
        <span className="font-semibold text-[var(--color-ink)] mr-1">
          Related Tools:
        </span>
        <Link href="/keywords" className="hover:text-[var(--color-accent)] underline">
          Keyword Research
        </Link>
        <span>•</span>
        <Link href="/video-audit" className="hover:text-[var(--color-accent)] underline">
          Video SEO Audit
        </Link>
        <span>•</span>
        <Link href="/outliers" className="hover:text-[var(--color-accent)] underline">
          Outlier Finder
        </Link>
        <span>•</span>
        <Link href="/competitors" className="hover:text-[var(--color-accent)] underline">
          Competitor Analysis
        </Link>
        <span>•</span>
        <Link href="/ai-studio" className="hover:text-[var(--color-accent)] underline">
          AI Studio
        </Link>
      </nav>
    </section>
  );
}
