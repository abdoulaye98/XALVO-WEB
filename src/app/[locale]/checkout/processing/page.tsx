import Link from "next/link";
import { setRequestLocale } from "next-intl/server";
import { DotLoader } from "@/components/ui/DotLoader";

export default async function Processing({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ orderId?: string; product?: string }>;
}) {
  const { locale } = await params;
  const sp = await searchParams;
  setRequestLocale(locale);

  return (
    <section className="mx-auto max-w-2xl px-4 py-16">
      <h1 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
        Processing payment
      </h1>
      <p className="mt-4 text-white/70">
        We’re confirming your payment. Downloads unlock only after a verified 2Checkout webhook/IPN
        is received.
      </p>

      <div className="mt-8 rounded-[var(--x-r-md)] bg-white/[0.03] p-6 shadow-[0_30px_90px_rgba(0,0,0,0.55)] backdrop-blur-xl">
        <DotLoader label="Processing" />
        <div className="mt-4 text-sm text-white/65">
          {sp.orderId ? (
            <div>Order: {sp.orderId}</div>
          ) : (
            <div>Order: pending (DB not configured yet)</div>
          )}
          {sp.product ? <div>Product: {sp.product}</div> : null}
        </div>
      </div>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Link
          href={`/${locale}/account/downloads`}
          className="inline-flex h-11 items-center justify-center rounded-full bg-white px-6 text-sm font-medium text-black hover:bg-white/90"
        >
          Go to downloads
        </Link>
        <Link
          href={`/${locale}/shop`}
          className="inline-flex h-11 items-center justify-center rounded-full bg-white/[0.06] px-6 text-sm font-medium text-white hover:bg-white/[0.10]"
        >
          Back to store
        </Link>
      </div>
    </section>
  );
}

