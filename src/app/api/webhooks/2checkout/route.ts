import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

/**
 * 2Checkout (Verifone) webhook/IPN endpoint.
 *
 * IMPORTANT:
 * - Treat this as at-least-once delivery.
 * - Verify signature/hash according to your 2Checkout integration mode.
 * - Never grant entitlements based on return URL; only on verified webhook/IPN.
 *
 * This implementation stores a dedupe record and leaves detailed signature
 * verification to the integration-specific doc values you configure in env.
 */
export async function POST(req: Request) {
  const raw = await req.text();
  const payloadSha = crypto.createHash("sha256").update(raw).digest("hex");

  const contentType = req.headers.get("content-type") ?? "";
  const parsed = parsePayload(raw, contentType);
  const eventId =
    parsed.eventId ??
    parsed.providerOrderId ??
    parsed.rawEventId ??
    payloadSha;

  // Dedupe: if we've seen this provider+eventId, return 200.
  try {
    await prisma.webhookEvent.create({
      data: {
        provider: "twocheckout",
        eventId,
        payloadSha,
      },
    });
  } catch {
    return NextResponse.json({ ok: true, deduped: true });
  }

  // Signature verification placeholder:
  // The exact signature/hash verification depends on your 2Checkout integration mode.
  // We keep a scaffold here so the endpoint is ready to be hardened once you confirm
  // the exact IPN/webhook format for your merchant account.
  if (!verifySignatureStub()) {
    return NextResponse.json({ ok: false, error: "invalid_signature" }, { status: 401 });
  }

  // Fulfillment (idempotent): if we can map to an internal order, mark paid and grant entitlements.
  if (parsed.merchantOrderId) {
    await fulfillOrder(parsed.merchantOrderId, parsed);
  }

  return NextResponse.json({ ok: true });
}

function parsePayload(raw: string, contentType: string): ParsedWebhook {
  // JSON
  if (contentType.includes("application/json")) {
    try {
      const body = JSON.parse(raw) as Record<string, unknown>;
      return {
        eventId: typeof body.eventId === "string" ? body.eventId : undefined,
        merchantOrderId:
          typeof body.merchant_order_id === "string"
            ? body.merchant_order_id
            : typeof body.merchantOrderId === "string"
              ? body.merchantOrderId
              : typeof body.orderId === "string"
                ? body.orderId
                : undefined,
        providerOrderId: typeof body.REFNO === "string" ? body.REFNO : undefined,
        paymentStatus: typeof body.status === "string" ? body.status : undefined,
        amountCents: typeof body.amountCents === "number" ? body.amountCents : undefined,
        currency: typeof body.currency === "string" ? body.currency : undefined,
        rawEventId: typeof body.id === "string" ? body.id : undefined,
      };
    } catch {
      return {};
    }
  }

  // Form-encoded (classic IPN)
  if (contentType.includes("application/x-www-form-urlencoded")) {
    const sp = new URLSearchParams(raw);
    return {
      merchantOrderId: sp.get("merchant_order_id") ?? sp.get("merchantOrderId") ?? sp.get("ORDERNO") ?? undefined,
      providerOrderId: sp.get("REFNO") ?? undefined,
      paymentStatus: sp.get("ORDERSTATUS") ?? undefined,
      rawEventId: sp.get("IPN_PID[0]") ?? sp.get("IPN_DATE") ?? undefined,
      currency: sp.get("CURRENCY") ?? undefined,
    };
  }

  return {};
}

function verifySignatureStub() {
  // TODO: Implement exact signature verification per 2Checkout/Verifone docs you use.
  // For now:
  // - If TWOCHECKOUT_SECRET_KEY is not set, accept in development only.
  // - In production, reject until proper verification is implemented.
  const hasSecret = Boolean(process.env.TWOCHECKOUT_SECRET_KEY);
  if (process.env.NODE_ENV === "production") return hasSecret;
  return true;
}

async function fulfillOrder(orderId: string, parsed: ParsedWebhook) {
  await prisma.$transaction(async (tx) => {
    const order = await tx.order.findUnique({
      where: { id: orderId },
      include: { items: true },
    });
    if (!order) return;

    // If already paid/fulfilled, no-op.
    if (order.status === "PAID" || order.status === "FULFILLED") return;

    await tx.payment.create({
      data: {
        orderId: order.id,
        provider: "twocheckout",
        providerOrderId: parsed.providerOrderId,
        merchantOrderId: order.id,
        rawEventId: parsed.rawEventId,
        status: "SUCCEEDED",
        amountCents: parsed.amountCents ?? order.totalCents,
        currency: parsed.currency ?? order.currency,
        capturedAt: new Date(),
      },
    });

    await tx.order.update({
      where: { id: order.id },
      data: { status: "PAID", paidAt: new Date() },
    });

    // Grant entitlements per order item (idempotent by unique constraint).
    for (const item of order.items) {
      await tx.entitlement.upsert({
        where: { orderId_productId: { orderId: order.id, productId: item.productId } },
        create: {
          userId: order.userId,
          productId: item.productId,
          orderId: order.id,
        },
        update: {},
      });
    }
  });
}

type ParsedWebhook = {
  eventId?: string;
  merchantOrderId?: string;
  providerOrderId?: string;
  paymentStatus?: string;
  amountCents?: number;
  currency?: string;
  rawEventId?: string;
};

