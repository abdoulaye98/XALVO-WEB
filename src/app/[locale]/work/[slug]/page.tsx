import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { isValidWorkSlug } from "@/data/workPortfolio";

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!isValidWorkSlug(slug)) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <header className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {titleFromSlug(slug)}
        </h1>
        <p className="text-white/70">
          Based in Bamako, Mali, working worldwide. This is an MVP case study scaffold that will
          expand into 1000+ words with artifacts, before/after, and measurable outcomes.
        </p>
      </header>

      <div className="mt-10 space-y-10 text-white/80 leading-relaxed">
        <Section title="Challenge">
          <p>
            The brand needed a clearer identity system that could scale across social media, web,
            and product touchpoints while staying culturally grounded and globally readable.
          </p>
        </Section>
        <Section title="Strategy">
          <p>
            We defined a system-first direction: typography, color roles, components, and content
            templates. The goal was consistent output and faster production for the team.
          </p>
        </Section>
        <Section title="System">
          <ul className="list-disc pl-6 space-y-2">
            <li>Identity and logo system</li>
            <li>Social template library (carousel/story)</li>
            <li>Website visual direction</li>
            <li>Tooling notes for repeatable production</li>
          </ul>
        </Section>
        <Section title="Results">
          <p>
            Results will be documented with before/after visuals and performance metrics where
            available (engagement lift, conversion improvement, production time saved).
          </p>
        </Section>

        <Section title="Explore next (internal link graph)">
          <div className="grid gap-3 sm:grid-cols-2">
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/services/brand-identity`}>
              Service: Brand Identity →
            </Link>
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/services/plugin-development`}>
              Service: Plugin Development →
            </Link>
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/work`}>
              More case studies →
            </Link>
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/shop`}>
              Plugin store →
            </Link>
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}`}>
              Home →
            </Link>
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/contact`}>
              Contact →
            </Link>
          </div>
        </Section>
      </div>
    </article>
  );
}

function titleFromSlug(slug: string) {
  switch (slug) {
    case "brand-identity-african-startup":
      return "Brand Identity for African Startup";
    case "website-design-mali-company":
      return "Website Design for Mali Company";
    case "plugin-development-saas":
      return "Plugin Development for SaaS";
    default:
      return "Case study";
  }
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold tracking-tight text-white">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  );
}

