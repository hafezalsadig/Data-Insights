import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site-config";
import { sendOptionalNotification } from "@/lib/email";

export const runtime = "nodejs";

const schema = z.object({
  fullName: z.string().trim().min(2).max(120),
  organization: z.string().trim().min(2).max(160),
  email: z.string().trim().email().max(160),
  serviceId: z.string().trim().min(1),
  needDescription: z.string().trim().min(10).max(2000),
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

    const { fullName, organization, email, serviceId, needDescription, locale } =
      parsed.data;

    const service = await prisma.service.findUnique({
      where: { id: serviceId },
      select: { id: true, titleAr: true, titleEn: true },
    });

    if (!service) {
      return NextResponse.json(
        { error: "invalid_service" },
        { status: 404 }
      );
    }

    if (siteConfig.isPersistenceDisabled) {
      return NextResponse.json(
        { ok: true, demoMode: true },
        { status: 200 }
      );
    }

    const record = await prisma.consultationRequest.create({
      data: {
        fullName,
        organization,
        email,
        serviceId: service.id,
        needDescription,
        locale,
      },
    });

    await sendOptionalNotification({
      subject: `[Data insights] New Consultation Request: ${service.titleEn}`,
      text: `Name: ${fullName}\nOrganization: ${organization}\nEmail: ${email}\nService: ${service.titleEn}\nLocale: ${locale}\nNeed: ${needDescription}`,
    });

    return NextResponse.json(
      { ok: true, demoMode: false, id: record.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Consultation request error:", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
