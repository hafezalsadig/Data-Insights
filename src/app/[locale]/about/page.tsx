import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CheckCircle2, Info } from "lucide-react";
import { getDictionary, isValidLocale, Locale } from "@/lib/i18n";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: t.about.pageTitle,
    description: t.about.pageDescription,
  };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const t = getDictionary(typedLocale);

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div>
          <h1 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
            {t.about.pageTitle}
          </h1>
          <p className="mt-3 text-base text-navy-600 sm:text-lg">
            {t.about.pageDescription}
          </p>
        </div>

        <section className="rounded-2xl border border-navy-100 bg-navy-900 p-8 text-white">
          <h2 className="text-2xl font-bold text-teal-400">
            {t.about.missionTitle}
          </h2>
          <p className="mt-3 text-base leading-relaxed text-navy-100 sm:text-lg">
            {t.about.missionText}
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold text-navy-900">
            {t.about.approachTitle}
          </h2>
          <ul className="mt-5 space-y-4">
            {t.about.approachPoints.map((point, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 rounded-xl border border-navy-100 bg-white p-5 shadow-sm"
              >
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-teal-600"
                  aria-hidden="true"
                />
                <span className="text-sm leading-relaxed text-navy-800 sm:text-base">
                  {point}
                </span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-navy-100 bg-navy-50/70 p-6 sm:p-8">
          <div className="flex items-start gap-3">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-teal-700"
              aria-hidden="true"
            />
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                {t.about.teamNoticeTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-navy-700">
                {t.about.teamNoticeText}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
