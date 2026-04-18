import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";

export async function GET(req: Request) {
  const session = await auth();
  if (!session?.user?.email) {
    return NextResponse.redirect(new URL("/api/auth/signin", req.url));
  }

  const url = new URL(req.url);
  const productSlug = url.searchParams.get("product");
  const locale = url.searchParams.get("locale") ?? "en";

  if (!productSlug) {
    return NextResponse.redirect(new URL(`/${locale}/shop`, req.url));
  }

  // Create internal order (best-effort; DB must be configured to succeed).
  let orderId: string | null = null;
  try {
    const user = await prisma.user.findUnique({ where: { email: session.user.email } });
    if (user) {
      const product = await prisma.product.findUnique({ where: { slug: productSlug } });
      if (product) {
        const order = await prisma.order.create({
          data: {
            userId: user.id,
            status: "PAYMENT_PENDING",
            provider: "twocheckout",
            items: {
              create: [{ productId: product.id, quantity: 1, unitCents: 0 }],
            },
          },
        });
        orderId = order.id;
      }
    }
  } catch {
    // In MVP scaffolding we allow this to fail when DB isn't configured.
  }

  // TODO (payments-webhooks): build real Hosted Checkout session and redirect to 2Checkout payment URL.
  // For now, route to a processing screen.
  const returnUrl = new URL(`/${locale}/checkout/processing`, req.url);
  if (orderId) returnUrl.searchParams.set("orderId", orderId);
  returnUrl.searchParams.set("product", productSlug);

  return NextResponse.redirect(returnUrl);
}

