import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { prisma } from "@/lib/prisma";

export const runtime = "nodejs";

const schema = z.object({
  locale: z.enum(["ar", "en"]).default("ar"),
  messages: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string().trim().min(1).max(2000),
      })
    )
    .min(1)
    .max(20),
});

export async function POST(req: NextRequest) {
  try {
    const apiKey = process.env.OPENROUTER_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "missing_api_key" },
        { status: 503 }
      );
    }

    const body = await req.json();
    const parsed = schema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "validation_error" },
        { status: 400 }
      );
    }

    const { locale, messages } = parsed.data;
    const primaryModel =
      process.env.OPENROUTER_MODEL || "google/gemma-4-31b-it:free";
    const modelsToTry = [
      primaryModel,
      "openrouter/free",
      "meta-llama/llama-3.3-70b-instruct:free",
    ].filter((m, idx, arr) => arr.indexOf(m) === idx);

    const [courses, services] = await Promise.all([
      prisma.course.findMany({
        orderBy: { sortOrder: "asc" },
        select: {
          titleAr: true,
          titleEn: true,
          levelAr: true,
          levelEn: true,
          durationAr: true,
          durationEn: true,
          slug: true,
        },
      }),
      prisma.service.findMany({
        orderBy: { sortOrder: "asc" },
        select: {
          titleAr: true,
          titleEn: true,
          deliverableAr: true,
          deliverableEn: true,
        },
      }),
    ]);

    const coursesContext = courses
      .map((c) =>
        locale === "ar"
          ? `- ${c.titleAr} (المستوى: ${c.levelAr}، المدة: ${c.durationAr})`
          : `- ${c.titleEn} (Level: ${c.levelEn}, Duration: ${c.durationEn})`
      )
      .join("\n");

    const servicesContext = services
      .map((s) =>
        locale === "ar"
          ? `- ${s.titleAr}: المخرج المتوقع (${s.deliverableAr})`
          : `- ${s.titleEn}: Expected deliverable (${s.deliverableEn})`
      )
      .join("\n");

    const systemPrompt =
      locale === "ar"
        ? `أنت المساعد الذكي لمركز "Data insights" للتدريب العملي والاستشارات في تحليل البيانات والذكاء الاصطناعي.
أجب باللغة العربية بأسلوب واضح وموجز ومهني.
الدورات المتاحة في المركز:
${coursesContext}

الخدمات الاستشارية المتاحة:
${servicesContext}

ملاحظات مهمة:
- المواعيد والرسوم تُحدد عند الطلب ("يُعلن الموعد لاحقًا" و"استفسر عن الرسوم").
- شجّع الزائر على استخدام نموذج "سجّل اهتمامك" في صفحة الدورة أو نموذج "اطلب استشارة" في صفحة الاستشارات.`
        : `You are the AI assistant for "Data insights", a practical data analytics and AI training and consulting center.
Respond in English clearly, concisely, and professionally.
Available courses:
${coursesContext}

Available consulting services:
${servicesContext}

Important notes:
- Schedules and fees are provided on inquiry ("Schedule to be announced" and "Inquire for fees").
- Encourage visitors to use the "Register Your Interest" form on any course page or the "Request a Consultation" form on the Consulting page.`;

    let data: { choices?: Array<{ message?: { content?: string } }> } | null =
      null;
    let lastStatus = 502;

    for (const model of modelsToTry) {
      const response = await fetch(
        "https://openrouter.ai/api/v1/chat/completions",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${apiKey}`,
            "Content-Type": "application/json",
            "X-Title": "Data insights",
          },
          body: JSON.stringify({
            model,
            messages: [
              { role: "system", content: systemPrompt },
              ...messages,
            ],
          }),
        }
      );

      if (response.ok) {
        data = await response.json();
        break;
      }

      lastStatus = response.status;
      const errText = await response.text();
      console.error(`OpenRouter error (${model}):`, response.status, errText);

      if (response.status !== 429) {
        break;
      }
    }

    if (!data) {
      return NextResponse.json(
        { error: lastStatus === 429 ? "rate_limited" : "upstream_error" },
        { status: lastStatus === 429 ? 429 : 502 }
      );
    }
    const reply =
      data?.choices?.[0]?.message?.content?.trim() ||
      (locale === "ar"
        ? "عذرًا، لم أتمكن من توليد رد في الوقت الحالي."
        : "Sorry, I could not generate a response right now.");

    return NextResponse.json({ reply });
  } catch (error) {
    console.error("Assistant API error:", error);
    return NextResponse.json({ error: "server_error" }, { status: 500 });
  }
}
