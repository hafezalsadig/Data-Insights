import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  Clock,
  Monitor,
  Calendar,
  CreditCard,
  CheckCircle2,
  FolderGit2,
} from "lucide-react";
import { prisma } from "@/lib/prisma";
import { getDictionary, isValidLocale, Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { CourseInterestModal } from "@/components/CourseInterestModal";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) return {};

  return {
    title: locale === "ar" ? course.titleAr : course.titleEn,
    description: locale === "ar" ? course.summaryAr : course.summaryEn,
  };
}

export default async function CourseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const t = getDictionary(typedLocale);
  const BackArrow = typedLocale === "ar" ? ArrowRight : ArrowLeft;

  const course = await prisma.course.findUnique({ where: { slug } });
  if (!course) notFound();

  const title = typedLocale === "ar" ? course.titleAr : course.titleEn;
  const summary = typedLocale === "ar" ? course.summaryAr : course.summaryEn;
  const category =
    typedLocale === "ar" ? course.categoryAr : course.categoryEn;
  const level = typedLocale === "ar" ? course.levelAr : course.levelEn;
  const targetAudience =
    typedLocale === "ar" ? course.targetAudienceAr : course.targetAudienceEn;
  const prerequisites =
    typedLocale === "ar" ? course.prerequisitesAr : course.prerequisitesEn;
  const objectives: string[] = JSON.parse(
    typedLocale === "ar" ? course.objectivesAr : course.objectivesEn
  );
  const syllabus: string[] = JSON.parse(
    typedLocale === "ar" ? course.syllabusAr : course.syllabusEn
  );
  const duration =
    typedLocale === "ar" ? course.durationAr : course.durationEn;
  const delivery =
    typedLocale === "ar" ? course.deliveryAr : course.deliveryEn;
  const schedule =
    typedLocale === "ar" ? course.scheduleAr : course.scheduleEn;
  const fee = typedLocale === "ar" ? course.feeAr : course.feeEn;
  const projectTitle =
    typedLocale === "ar" ? course.projectTitleAr : course.projectTitleEn;
  const projectDesc =
    typedLocale === "ar" ? course.projectDescAr : course.projectDescEn;

  return (
    <div className="py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Link
          href={`/${typedLocale}/courses`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-teal-600"
        >
          <BackArrow className="h-4 w-4" aria-hidden="true" />
          <span>{t.courses.backToCourses}</span>
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-3">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-md bg-teal-50 px-3 py-1 text-teal-700">
                  {category}
                </span>
                <span className="rounded-md bg-navy-100 px-3 py-1 text-navy-700">
                  {level}
                </span>
              </div>
              <h1 className="mt-4 text-3xl font-extrabold text-navy-900 sm:text-4xl">
                {title}
              </h1>
              <p className="mt-3 text-base leading-relaxed text-navy-600 sm:text-lg">
                {summary}
              </p>
            </div>

            <div className="overflow-hidden rounded-2xl border border-navy-100">
              <img
                src={course.imageUrl}
                alt={title}
                className="h-64 w-full object-cover sm:h-80"
              />
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-xl border border-navy-100 bg-navy-50/40 p-5">
                <h2 className="text-base font-bold text-navy-900">
                  {t.courses.targetAudience}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-700">
                  {targetAudience}
                </p>
              </div>
              <div className="rounded-xl border border-navy-100 bg-navy-50/40 p-5">
                <h2 className="text-base font-bold text-navy-900">
                  {t.courses.prerequisites}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-700">
                  {prerequisites}
                </p>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy-900">
                {t.courses.objectives}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {objectives.map((obj, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm text-navy-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                      aria-hidden="true"
                    />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xl font-bold text-navy-900">
                {t.courses.syllabus}
              </h2>
              <ol className="mt-4 space-y-2.5">
                {syllabus.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-lg border border-navy-100 bg-white px-4 py-3 text-sm text-navy-800"
                  >
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-navy-900 text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <span className="pt-0.5">{item}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-6">
              <div className="flex items-center gap-2 text-teal-800">
                <FolderGit2 className="h-5 w-5" aria-hidden="true" />
                <h2 className="text-lg font-bold">
                  {t.courses.capstoneProject}: {projectTitle}
                </h2>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-navy-700">
                {projectDesc}
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-1">
            <div className="sticky top-24 rounded-2xl border border-navy-100 bg-white p-6 shadow-sm">
              <h2 className="text-lg font-bold text-navy-900">{title}</h2>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-center justify-between border-b border-navy-100 pb-3">
                  <dt className="flex items-center gap-2 text-navy-500">
                    <Clock className="h-4 w-4 text-teal-600" aria-hidden="true" />
                    <span>{t.courses.duration}</span>
                  </dt>
                  <dd className="font-semibold text-navy-900">{duration}</dd>
                </div>

                <div className="flex items-center justify-between border-b border-navy-100 pb-3">
                  <dt className="flex items-center gap-2 text-navy-500">
                    <Monitor className="h-4 w-4 text-teal-600" aria-hidden="true" />
                    <span>{t.courses.delivery}</span>
                  </dt>
                  <dd className="font-semibold text-navy-900">{delivery}</dd>
                </div>

                <div className="flex items-center justify-between border-b border-navy-100 pb-3">
                  <dt className="flex items-center gap-2 text-navy-500">
                    <Calendar className="h-4 w-4 text-teal-600" aria-hidden="true" />
                    <span>{t.courses.schedule}</span>
                  </dt>
                  <dd className="font-semibold text-navy-900">{schedule}</dd>
                </div>

                <div className="flex items-center justify-between pb-2">
                  <dt className="flex items-center gap-2 text-navy-500">
                    <CreditCard className="h-4 w-4 text-teal-600" aria-hidden="true" />
                    <span>{t.courses.fee}</span>
                  </dt>
                  <dd className="font-semibold text-navy-900">{fee}</dd>
                </div>
              </dl>

              <div className="mt-6">
                <CourseInterestModal
                  courseId={course.id}
                  courseTitle={title}
                  locale={typedLocale}
                  isDemoMode={siteConfig.isPersistenceDisabled}
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
