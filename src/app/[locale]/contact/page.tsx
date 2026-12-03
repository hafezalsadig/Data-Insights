import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { getDictionary, isValidLocale, Locale } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";
import { ContactForm } from "@/components/ContactForm";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    title: t.contact.pageTitle,
    description: t.contact.pageDescription,
  };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const typedLocale: Locale = locale;
  const t = getDictionary(typedLocale);

  const hasSocials =
    siteConfig.socials.linkedin ||
    siteConfig.socials.x ||
    siteConfig.socials.youtube;

  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-extrabold text-navy-900 sm:text-4xl">
            {t.contact.pageTitle}
          </h1>
          <p className="mt-3 text-base text-navy-600 sm:text-lg">
            {t.contact.pageDescription}
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ContactForm
              locale={typedLocale}
              isDemoMode={siteConfig.isPersistenceDisabled}
            />
          </div>

          <aside className="rounded-2xl border border-navy-100 bg-navy-50/60 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-navy-900">
              {t.contact.infoTitle}
            </h2>

            <dl className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-5 w-5 text-teal-600" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-navy-900">
                    {t.contact.emailLabel}
                  </dt>
                  <dd className="mt-0.5 text-navy-700">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="hover:text-teal-700"
                    >
                      {siteConfig.email}
                    </a>
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 text-teal-600" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-navy-900">
                    {t.contact.phoneLabel}
                  </dt>
                  <dd className="mt-0.5 text-navy-700" dir="ltr">
                    {siteConfig.phone}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 text-teal-600" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-navy-900">
                    {t.contact.locationLabel}
                  </dt>
                  <dd className="mt-0.5 text-navy-700">
                    {typedLocale === "ar"
                      ? siteConfig.locationAr
                      : siteConfig.locationEn}
                  </dd>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 text-teal-600" aria-hidden="true" />
                <div>
                  <dt className="font-semibold text-navy-900">
                    {t.contact.hoursLabel}
                  </dt>
                  <dd className="mt-0.5 text-navy-700">
                    {typedLocale === "ar"
                      ? siteConfig.workingHoursAr
                      : siteConfig.workingHoursEn}
                  </dd>
                </div>
              </div>
            </dl>

            {hasSocials && (
              <div className="mt-8 border-t border-navy-200 pt-6">
                <h3 className="text-sm font-bold text-navy-900">
                  {t.contact.socialsTitle}
                </h3>
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  {siteConfig.socials.linkedin && (
                    <a
                      href={siteConfig.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-700 hover:underline"
                    >
                      LinkedIn
                    </a>
                  )}
                  {siteConfig.socials.x && (
                    <a
                      href={siteConfig.socials.x}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-700 hover:underline"
                    >
                      X
                    </a>
                  )}
                  {siteConfig.socials.youtube && (
                    <a
                      href={siteConfig.socials.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-700 hover:underline"
                    >
                      YouTube
                    </a>
                  )}
                </div>
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
