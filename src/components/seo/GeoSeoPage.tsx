import Link from "next/link";

export function GeoSeoPage({
  locale,
  title,
  intro,
}: {
  locale: string;
  title: string;
  intro: string;
}) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <header className="space-y-4">
        <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
          {title}
        </h1>
        <p className="text-white/70">{intro}</p>
      </header>

      <section className="mt-10 space-y-6 text-white/80 leading-relaxed">
        <p>
          This page is part of Xalvo’s geo authority architecture. It will be expanded into a
          1500 to 2500 word long form page with localized examples, FAQs, and structured data.
        </p>
        <p>
          Xalvo . is based in Bamako, Mali and serves brands across Mali, West Africa, Africa, and
          worldwide, with a premium, system first approach to design.
        </p>

        <h2 className="text-xl font-semibold tracking-tight text-white">Explore services</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/services/brand-identity`}>
            Brand Identity →
          </Link>
          <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/services/graphic-design`}>
            Graphic Design →
          </Link>
          <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/services/plugin-development`}>
            Plugin Development →
          </Link>
          <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/contact`}>
            Start a project →
          </Link>
        </div>

        <h2 className="text-xl font-semibold tracking-tight text-white">See proof</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/work`}>
            Case studies →
          </Link>
          <Link className="rounded-lg bg-white/[0.03] p-4 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]" href={`/${locale}/shop`}>
            Plugins & products →
          </Link>
        </div>
      </section>
    </article>
  );
}

