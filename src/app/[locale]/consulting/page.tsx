import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getDictionary, isValidLocale, Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { ConsultationForm } from "@/components/ConsultationForm";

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
    title: t.consulting.pageTitle,
    description: t.consulting.pageDescription,
  };
}

export default async function ConsultingPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ service?: string }>;
}) {
  const { locale } = await params;
  const { service: selectedServiceSlug } = await searchParams;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const t = getDictionary(typedLocale);

  const services = await prisma.service.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <h1 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
              {t.consulting.pageTitle}
            </h1>
            <p className="mt-3 text-base text-navy-600 sm:text-lg">
              {t.consulting.pageDescription}
            </p>
          </div>
          <Link
            href={`/${typedLocale}/consulting?service=team-training#consultation-form`}
            className="inline-flex shrink-0 items-center justify-center rounded-lg bg-teal-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500"
          >
            {t.consulting.ctaTeamTraining}
          </Link>
        </div>

        {/* Services Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.id}
              className="flex flex-col rounded-xl border border-navy-100 bg-white p-6 shadow-sm"
            >
              <h2 className="text-xl font-bold text-navy-900">
                {typedLocale === "ar" ? service.titleAr : service.titleEn}
              </h2>
              <p className="mt-2.5 flex-1 text-sm leading-relaxed text-navy-600">
                {typedLocale === "ar" ? service.summaryAr : service.summaryEn}
              </p>
              <div className="mt-4 rounded-lg bg-teal-50/70 p-3 text-xs">
                <span className="font-bold text-teal-800">
                  {t.consulting.expectedDeliverable}:{" "}
                </span>
                <span className="text-navy-800">
                  {typedLocale === "ar"
                    ? service.deliverableAr
                    : service.deliverableEn}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Work Stages */}
        <section className="mt-16 rounded-2xl bg-navy-900 p-8 text-white sm:p-10">
          <h2 className="text-2xl font-bold sm:text-3xl">
            {t.consulting.workStagesTitle}
          </h2>
          <p className="mt-2 text-sm text-navy-200 sm:text-base">
            {t.consulting.workStagesSubtitle}
          </p>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.consulting.stages.map((stage) => (
              <div
                key={stage.step}
                className="rounded-xl border border-navy-700 bg-navy-800/60 p-5"
              >
                <span className="text-xs font-bold text-teal-400">
                  {stage.step}
                </span>
                <h3 className="mt-2 text-lg font-bold">{stage.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-navy-200">
                  {stage.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Consultation Request Form */}
        <section className="mt-16">
          <ConsultationForm
            services={services.map((s) => ({
              id: s.id,
              slug: s.slug,
              titleAr: s.titleAr,
              titleEn: s.titleEn,
            }))}
            locale={typedLocale}
            initialServiceSlug={selectedServiceSlug}
            isDemoMode={siteConfig.isPersistenceDisabled}
          />
        </section>
      </div>
    </div>
  );
}
