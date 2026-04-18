import { setRequestLocale } from "next-intl/server";
import { getTranslations } from "next-intl/server";

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const g = await getTranslations("global");

  return (
    <article className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
        Start a project
      </h1>
      <p className="mt-4 text-white/85">{g("basedLine")}</p>

      <div className="mt-10 space-y-6 text-white/90 leading-relaxed">
        <p>
          Tell us what you’re building and what you need: brand identity, social design system, web
          design, or a custom plugin/tool. We’ll reply with next steps.
        </p>

        <div className="rounded-[var(--x-r-md)] bg-white/[0.10] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <div className="text-sm text-white/85">
            Contact form will be implemented (Phase 1). For now:
          </div>
          <div className="mt-3 text-white">
            Email: <span className="text-white/90">hello@xalvo.com</span>
          </div>
          <div className="mt-1 text-white">
            Location: <span className="text-white/90">Bamako, Mali</span>
          </div>
        </div>
      </div>
    </article>
  );
}

