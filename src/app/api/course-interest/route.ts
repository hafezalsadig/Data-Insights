import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { siteConfig } from "@/lib/site-config";
import { sendOptionalNotification } from "@/lib/email";

export const runtime = "nodejs";

const schema = z.object({
  fullName: z.string().trim().min(2).max(120),
  email: z.string().trim().email().max(160),
  courseId: z.string().trim().min(1),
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

    const { fullName, email, courseId, locale } = parsed.data;

    const course = await prisma.course.findUnique({
      where: { id: courseId },
      select: { id: true, titleAr: true, titleEn: true },
    });

    if (!course) {
      return NextResponse.json(
        { error: "invalid_course" },
        { status: 404 }
      );
    }

    if (siteConfig.isPersistenceDisabled) {
      return NextResponse.json(
        { ok: true, demoMode: true },
        { status: 200 }
      );
    }

    const record = await prisma.courseInterest.create({
      data: {
        fullName,
        email,
        courseId: course.id,
        locale,
      },
    });

    await sendOptionalNotification({
      subject: `[Data insights] New Course Interest: ${course.titleEn}`,
      text: `Name: ${fullName}\nEmail: ${email}\nCourse: ${course.titleEn} (${course.titleAr})\nLocale: ${locale}`,
    });

    return NextResponse.json(
      { ok: true, demoMode: false, id: record.id },
      { status: 201 }
    );
  } catch (error) {
    console.error("Course interest error:", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
