import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getDictionary, isValidLocale, Locale } from "@/lib/i18n";
import { CoursesCatalog } from "@/components/CoursesCatalog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: t.courses.pageTitle,
    description: t.courses.pageDescription,
  };
}

export default async function CoursesPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const t = getDictionary(typedLocale);

  const courses = await prisma.course.findMany({
    orderBy: { sortOrder: "asc" },
    select: {
      id: true,
      slug: true,
      categoryKey: true,
      categoryAr: true,
      categoryEn: true,
      levelKey: true,
      levelAr: true,
      levelEn: true,
      titleAr: true,
      titleEn: true,
      summaryAr: true,
      summaryEn: true,
      durationAr: true,
      durationEn: true,
      imageUrl: true,
    },
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
            {t.courses.pageTitle}
          </h1>
          <p className="mt-3 text-base text-navy-600 sm:text-lg">
            {t.courses.pageDescription}
          </p>
        </div>

        <div className="mt-10">
          <CoursesCatalog courses={courses} locale={typedLocale} />
        </div>
      </div>
    </div>
  );
}
