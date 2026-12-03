import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site-config";
import { sendOptionalNotification } from "@/lib/email";

export const runtime = "nodejs";

const schema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  subject: z.string().trim().min(2).max(200),
  message: z.string().trim().min(10).max(3000),
  locale: z.enum(["ar", "en"]).default("ar"),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = schema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "validation_error", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { fullName, email, subject, message, locale } = parsed.data;

    if (siteConfig.isPersistenceDisabled) {
      return NextResponse.json(
        { ok: true, demoMode: true },
        { status: 200 }
      );
    }

    const record = await prisma.contactMessage.create({
      data: {
        fullName,
        email,
        subject,
        message,
        locale,
      },
    });

    await sendOptionalNotification({
      subject: `[Data insights] Contact Message: ${subject}`,
      text: `Name: ${fullName}\nEmail: ${email}\nLocale: ${locale}\nMessage:\n${message}`,
    });

    return NextResponse.json(
      { ok: true, demoMode: false, id: record.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Contact message error:", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
