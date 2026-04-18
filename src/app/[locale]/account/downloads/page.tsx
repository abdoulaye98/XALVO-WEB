import { auth } from "@/auth";
import { setRequestLocale } from "next-intl/server";
import Link from "next/link";

export default async function DownloadsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const session = await auth();

  if (!session?.user) {
    return (
      <section className="mx-auto max-w-3xl px-4 py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Downloads</h1>
        <p className="mt-4 text-white/85">Please sign in to view downloads.</p>
        <Link className="mt-6 inline-flex rounded-full bg-white px-6 py-3 text-sm font-medium text-black" href="/api/auth/signin">
          Sign in
        </Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-white">Downloads</h1>
      <p className="mt-4 text-white/85">
        Downloads unlock only after webhook-confirmed payment and entitlement grant.
      </p>
      <div className="mt-10 rounded-[var(--x-r-md)] bg-white/[0.10] p-6 text-sm text-white/85 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        No downloads yet.
      </div>
    </section>
  );
}

