import Link from "next/link";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

const allowed = ["grid-ritual", "brief-to-board", "launch-season-kit"] as const;

export default async function ShopProductPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  if (!allowed.includes(slug as (typeof allowed)[number])) notFound();

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <header className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {titleFromSlug(slug)}
        </h1>
        <p className="text-white/70">
          Built by Xalvo ., a design house based in Bamako, Mali. This product page will expand with demo previews, license terms, updates policy, and FAQs (EN/FR parity).
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link
            href={`/api/checkout/start?locale=${encodeURIComponent(locale)}&product=${encodeURIComponent(slug)}`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black hover:bg-white/90"
          >
            Buy (login required)
          </Link>
          <Link
            href={`/${locale}/contact`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-white/[0.06] px-6 text-sm font-medium text-white hover:bg-white/[0.10]"
          >
            Request custom tool
          </Link>
        </div>
      </header>

      <section className="mt-12 space-y-10 leading-relaxed text-white/80">
        <Section title="Preview-first">
          <p>
            This area will show: Input → UI → Output, plus a short optimized loop demo (lazy-loaded).
          </p>
        </Section>
        <Section title="License + updates">
          <p>
            License and updates policy will be displayed clearly (trust block) alongside secure payments via 2Checkout.
          </p>
        </Section>
        <Section title="FAQ">
          <p>FAQ content will be localized and expanded.</p>
        </Section>
        <Section title="Explore next (internal link graph)">
          <div className="grid gap-3 sm:grid-cols-2">
            <Link
              className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
              href={`/${locale}/services/plugin-development`}
            >
              Service: Plugin Development →
            </Link>
            <Link
              className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
              href={`/${locale}/services/brand-identity`}
            >
              Service: Brand Identity →
            </Link>
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/work`}>
              Case studies →
            </Link>
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/shop`}>
              More products →
            </Link>
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}`}>
              Home →
            </Link>
            <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/contact`}>
              Contact →
            </Link>
          </div>
        </Section>
      </section>
    </article>
  );
}

function titleFromSlug(slug: string) {
  switch (slug) {
    case "grid-ritual":
      return "Grid Ritual";
    case "brief-to-board":
      return "Brief to Board";
    case "launch-season-kit":
      return "Launch Season Kit";
    default:
      return "Product";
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
