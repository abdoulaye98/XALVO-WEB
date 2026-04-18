import Link from "next/link";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ServiceArticleSection } from "@/components/services/ServiceArticleSection";
import { ServiceDetailHero } from "@/components/services/ServiceDetailHero";

const allowedSlugs = [
  "brand-identity",
  "graphic-design",
  "social-media-design",
  "web-design",
  "ui-ux-design",
  "plugin-development",
] as const;

type ServiceSlug = (typeof allowedSlugs)[number];

function slugToLabelKey(slug: ServiceSlug) {
  const m = {
    "brand-identity": "brandIdentity",
    "graphic-design": "graphicDesign",
    "social-media-design": "socialMediaDesign",
    "web-design": "webDesign",
    "ui-ux-design": "uiUxDesign",
    "plugin-development": "pluginDevelopment",
  } as const;
  return m[slug];
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  if (!allowedSlugs.includes(slug as ServiceSlug)) notFound();

  const serviceSlug = slug as ServiceSlug;
  const t = await getTranslations("services");
  const heroTitle = t(slugToLabelKey(serviceSlug));
  const index = allowedSlugs.indexOf(serviceSlug) + 1;

  // NOTE: Content is intentionally long-form later. MVP ships with structured sections,
  // and will be expanded to 1500 to 2500 words per service (EN/FR parity).
  return (
    <>
      <ServiceDetailHero title={heroTitle} index={index} locale={locale} />

      <article
        id="service-content"
        className="mx-auto max-w-3xl scroll-mt-28 px-4 pb-20 pt-10 md:pt-14"
      >
        <p className="text-base leading-relaxed text-white/70 md:text-lg">
          Based in Bamako, Mali, working worldwide. We design systems that stay consistent across
          brand, content, and tools.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/${locale}/contact`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black hover:bg-white/90"
          >
            Start a project
          </Link>
          <Link
            href={`/${locale}/work`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-white/[0.06] px-6 text-sm font-medium text-white hover:bg-white/[0.10]"
          >
            See work
          </Link>
        </div>

        <div className="mt-14 space-y-10 text-white/80 leading-relaxed md:mt-16">
          <ServiceArticleSection title="What we do">
            <p>
              We build premium, usable design systems, not one off visuals. This page will expand
              into a full long-form SEO asset (EN/FR) with examples, frameworks, and FAQs tailored to
              Mali + Africa + worldwide search intent.
            </p>
          </ServiceArticleSection>

          <ServiceArticleSection title="Process">
            <ol className="list-decimal space-y-2 pl-6">
              <li>Discover (context, goals, audience)</li>
              <li>Design (system exploration and refinement)</li>
              <li>Deliver (organized assets + documentation)</li>
              <li>Evolve (support, iterations, extensions)</li>
            </ol>
          </ServiceArticleSection>

          <ServiceArticleSection title="Case studies">
            <p>
              See related work in our case studies. Each case study will be 1000+ words and include
              before/after, artifacts, and measurable results.
            </p>
            <Link className="text-white/90 hover:text-white" href={`/${locale}/work`}>
              View case studies →
            </Link>
          </ServiceArticleSection>

          <ServiceArticleSection title="Pricing hint">
            <p>
              Projects are scoped based on complexity and timelines. After a short call, we provide a
              clear proposal and milestones.
            </p>
          </ServiceArticleSection>

          <ServiceArticleSection title="FAQ">
            <ul className="space-y-3">
              <li>
                <strong className="text-white">Do you work internationally?</strong>
                <div className="text-white/70">
                  Yes. Remote first process, clear milestones, and structured handoff.
                </div>
              </li>
              <li>
                <strong className="text-white">Are you based in Mali?</strong>
                <div className="text-white/70">Yes. Based in Bamako, Mali.</div>
              </li>
            </ul>
          </ServiceArticleSection>

          <ServiceArticleSection title="Explore next">
            <div className="grid gap-3 sm:grid-cols-2">
              <Link
                className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
                href={`/${locale}/services/brand-identity`}
              >
                Service: Brand Identity →
              </Link>
              <Link
                className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
                href={`/${locale}/services/plugin-development`}
              >
                Service: Plugin Development →
              </Link>
              <Link
                className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
                href={`/${locale}/work`}
              >
                Case study: See work →
              </Link>
              <Link
                className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
                href={`/${locale}/shop`}
              >
                Shop: Browse products →
              </Link>
              <Link
                className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
                href={`/${locale}`}
              >
                Home →
              </Link>
              <Link
                className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
                href={`/${locale}/contact`}
              >
                Contact →
              </Link>
            </div>
          </ServiceArticleSection>
        </div>
      </article>
    </>
  );
}
