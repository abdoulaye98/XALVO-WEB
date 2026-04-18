import { NextResponse } from "next/server";
import { z } from "zod";
import {
  CONTACT_HELP_TOPICS,
  type ContactHelpTopic,
} from "@/lib/contact-form";

const helpTopicEnum = z.enum(
  CONTACT_HELP_TOPICS as unknown as [ContactHelpTopic, ...ContactHelpTopic[]],
);

const bodySchema = z.object({
  name: z.string().trim().min(1).max(200),
  email: z.string().trim().email().max(320),
  message: z.string().trim().min(10).max(8000),
  helpTopics: z.array(helpTopicEnum).min(1).max(CONTACT_HELP_TOPICS.length),
});

export async function POST(req: Request) {
  let json: unknown;
  try {
    json = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = bodySchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "validation" }, { status: 400 });
  }

  // Hook up SMTP / Resend / etc. when configured; for now log server-side only.
  console.info("[contact]", {
    email: parsed.data.email,
    name: parsed.data.name,
    len: parsed.data.message.length,
    helpTopics: parsed.data.helpTopics,
  });

  return NextResponse.json({ ok: true });
}
