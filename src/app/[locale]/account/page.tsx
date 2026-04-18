import { auth } from "@/auth";
import Link from "next/link";
import { getTranslations, setRequestLocale } from "next-intl/server";

export default async function AccountPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tHome = await getTranslations("home");
  const tAccount = await getTranslations("accountPage");

  const session = await auth();

  if (!session?.user) {
    return (
      <section className="mx-auto max-w-lg px-4 py-16">
        <h1 className="text-3xl font-semibold tracking-tight text-white">Account</h1>
        <p className="mt-4 text-white/70">
          Login is required before purchase. Use email login to access orders and downloads.
        </p>
        <p className="mt-3 text-sm text-white/55">{tAccount("firstTimeHint")}</p>
        <div className="mt-8 rounded-[var(--x-r-md)] bg-white/[0.03] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl">
          <p className="text-sm text-white/70">
            Email login setup requires SMTP credentials in `.env`.
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row">
            <Link
              href={`/api/auth/signin`}
              className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black hover:bg-white/90"
            >
              Sign in
            </Link>
            <Link
              href={`/${locale}/shop`}
              className="inline-flex h-11 items-center justify-center rounded-full bg-white/[0.06] px-6 text-sm font-medium text-white hover:bg-white/[0.10]"
            >
              {tHome("ctaSecondary")}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-white">Account</h1>
      <p className="mt-4 text-white/70">Signed in as {session.user.email}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        <Link
          href={`/${locale}/account/orders`}
          className="rounded-[var(--x-r-md)] bg-white/[0.03] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
        >
          <div className="text-lg font-medium text-white">Orders</div>
          <div className="mt-2 text-sm text-white/65">Invoices and payment status.</div>
        </Link>
        <Link
          href={`/${locale}/account/downloads`}
          className="rounded-[var(--x-r-md)] bg-white/[0.03] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl hover:bg-white/[0.05]"
        >
          <div className="text-lg font-medium text-white">Downloads</div>
          <div className="mt-2 text-sm text-white/65">Your entitlements and files.</div>
        </Link>
      </div>
    </section>
  );
}

