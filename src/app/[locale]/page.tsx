import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, BookOpen, Briefcase } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getDictionary, isValidLocale, Locale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const t = getDictionary(typedLocale);
  const ArrowIcon = typedLocale === "ar" ? ArrowLeft : ArrowRight;

  const [featuredCourses, featuredServices] = await Promise.all([
    prisma.course.findMany({
      where: { featured: true },
      orderBy: { sortOrder: "asc" },
      take: 3,
    }),
    prisma.service.findMany({
      where: { featured: true },
      orderBy: { sortOrder: "asc" },
      take: 4,
    }),
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-navy-900 py-20 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <span className="inline-block rounded-full bg-teal-600/20 px-4 py-1.5 text-xs font-semibold text-teal-300 ring-1 ring-teal-500/30">
                {t.home.heroBadge}
              </span>
              <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                {t.home.heroTitle}
              </h1>
              <p className="mt-5 text-base leading-relaxed text-navy-100 sm:text-lg">
                {t.home.heroSubtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href={`/${typedLocale}/courses`}
                  className="inline-flex items-center gap-2 rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  <span>{t.home.ctaExploreCourses}</span>
                </Link>
                <Link
                  href={`/${typedLocale}/consulting#consultation-form`}
                  className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-navy-900 shadow-sm transition hover:bg-navy-50"
                >
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span>{t.home.ctaRequestConsultation}</span>
                </Link>
                <Link
                  href={`/${typedLocale}/consulting?service=team-training#consultation-form`}
                  className="inline-flex items-center gap-2 rounded-lg border border-navy-400 px-5 py-3 text-sm font-semibold text-white transition hover:border-teal-400 hover:text-teal-300"
                >
                  <span>{t.home.ctaTeamTraining}</span>
                </Link>
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-2xl border border-navy-700 bg-navy-800 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
                  alt={
                    typedLocale === "ar"
                      ? "تحليل البيانات ولوحات المؤشرات في Data insights"
                      : "Data analytics and dashboards at Data insights"
                  }
                  className="h-72 w-full object-cover sm:h-96"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
                {t.home.featuredCoursesTitle}
              </h2>
              <p className="mt-2 text-navy-600">
                {t.home.featuredCoursesSubtitle}
              </p>
            </div>
            <Link
              href={`/${typedLocale}/courses`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600"
            >
              <span>{t.home.viewAllCourses}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {featuredCourses.map((course) => (
              <Link
                key={course.id}
                href={`/${typedLocale}/courses/${course.slug}`}
                className="group flex flex-col overflow-hidden rounded-xl border border-navy-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md"
              >
                <img
                  src={course.imageUrl}
                  alt={typedLocale === "ar" ? course.titleAr : course.titleEn}
                  className="h-44 w-full object-cover"
                />
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                    <span className="rounded-md bg-teal-50 px-2.5 py-1 text-teal-700">
                      {typedLocale === "ar"
                        ? course.categoryAr
                        : course.categoryEn}
                    </span>
                    <span className="text-navy-500">
                      {typedLocale === "ar" ? course.levelAr : course.levelEn}
                    </span>
                  </div>
                  <h3 className="mt-3 text-lg font-bold text-navy-900 group-hover:text-teal-700">
                    {typedLocale === "ar" ? course.titleAr : course.titleEn}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
                    {typedLocale === "ar" ? course.summaryAr : course.summaryEn}
                  </p>
                  <div className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-700">
                    <span>{t.courses.viewDetails}</span>
                    <ArrowIcon className="h-4 w-4" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Consulting Services */}
      <section className="bg-navy-50 py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
                {t.home.consultingTitle}
              </h2>
              <p className="mt-2 text-navy-600">
                {t.home.consultingSubtitle}
              </p>
            </div>
            <Link
              href={`/${typedLocale}/consulting`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600"
            >
              <span>{t.home.viewAllServices}</span>
              <ArrowIcon className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((service) => (
              <Link
                key={service.id}
                href={`/${typedLocale}/consulting?service=${service.slug}#consultation-form`}
                className="flex flex-col rounded-xl border border-navy-100 bg-white p-6 shadow-sm transition hover:border-teal-500 hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-navy-900">
                  {typedLocale === "ar" ? service.titleAr : service.titleEn}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
                  {typedLocale === "ar" ? service.summaryAr : service.summaryEn}
                </p>
                <div className="mt-4 border-t border-navy-100 pt-3 text-xs text-teal-700 font-medium">
                  {typedLocale === "ar"
                    ? service.deliverableAr
                    : service.deliverableEn}
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
              {t.home.howWeWorkTitle}
            </h2>
            <p className="mt-2 text-navy-600">{t.home.howWeWorkSubtitle}</p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {t.home.howWeWorkSteps.map((step, idx) => (
              <div
                key={idx}
                className="rounded-xl border border-navy-100 bg-navy-50/50 p-6"
              >
                <CheckCircle2
                  className="h-7 w-7 text-teal-600"
                  aria-hidden="true"
                />
                <h3 className="mt-4 text-lg font-bold text-navy-900">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
