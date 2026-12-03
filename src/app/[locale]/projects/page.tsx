import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { getDictionary, isValidLocale, Locale } from "@/lib/i18n";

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
    title: t.projects.pageTitle,
    description: t.projects.pageDescription,
  };
}

export default async function ProjectsPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const t = getDictionary(typedLocale);

  const projects = await prisma.project.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
            {t.projects.pageTitle}
          </h1>
          <p className="mt-3 text-base text-navy-600 sm:text-lg">
            {t.projects.pageDescription}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          {projects.map((project) => (
            <article
              key={project.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-navy-100 bg-white shadow-sm"
            >
              <img
                src={project.imageUrl}
                alt={typedLocale === "ar" ? project.titleAr : project.titleEn}
                className="h-48 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-md bg-navy-100 px-2.5 py-1 text-xs font-semibold text-navy-800">
                    {typedLocale === "ar" ? project.domainAr : project.domainEn}
                  </span>
                  <span className="rounded-md bg-teal-50 px-2.5 py-1 text-xs font-semibold text-teal-700">
                    {t.projects.demoBadge}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-bold text-navy-900">
                  {typedLocale === "ar" ? project.titleAr : project.titleEn}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-navy-600">
                  {typedLocale === "ar" ? project.summaryAr : project.summaryEn}
                </p>

                <dl className="mt-5 space-y-3 border-t border-navy-100 pt-4 text-xs">
                  <div>
                    <dt className="font-bold text-navy-900">
                      {t.projects.analyticalQuestion}
                    </dt>
                    <dd className="mt-1 text-navy-600">
                      {typedLocale === "ar"
                        ? project.analyticalQuestionAr
                        : project.analyticalQuestionEn}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-navy-900">
                      {t.projects.toolUsed}
                    </dt>
                    <dd className="mt-1 font-medium text-teal-700">
                      {typedLocale === "ar" ? project.toolAr : project.toolEn}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-bold text-navy-900">
                      {t.projects.deliverable}
                    </dt>
                    <dd className="mt-1 text-navy-600">
                      {typedLocale === "ar"
                        ? project.deliverableAr
                        : project.deliverableEn}
                    </dd>
                  </div>
                </dl>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
