import Link from "next/link";
import { BarChart2, Mail, Phone, MapPin } from "lucide-react";
import { Locale, getDictionary } from "@/lib/i18n";
import { siteConfig } from "@/lib/site-config";

export function Footer({ locale }: { locale: Locale }) {
  const t = getDictionary(locale);

  return (
    <footer className="border-t border-navy-800 bg-navy-900 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-teal-400">
                <BarChart2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="text-lg font-bold">{siteConfig.logoText}</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-navy-200">
              {t.footer.tagline}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-400">
              {t.footer.quickLinks}
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-navy-200">
              <li>
                <Link href={`/${locale}/courses`} className="hover:text-white">
                  {t.nav.courses}
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/consulting`}
                  className="hover:text-white"
                >
                  {t.nav.consulting}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/projects`} className="hover:text-white">
                  {t.nav.projects}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/about`} className="hover:text-white">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href={`/${locale}/contact`} className="hover:text-white">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-teal-400">
              {t.footer.contactUs}
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-navy-200">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-teal-400" aria-hidden="true" />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-white"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-teal-400" aria-hidden="true" />
                <span dir="ltr">{siteConfig.phone}</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-teal-400" aria-hidden="true" />
                <span>
                  {locale === "ar"
                    ? siteConfig.locationAr
                    : siteConfig.locationEn}
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-navy-800 pt-6 text-center text-xs text-navy-300">
          © {new Date().getFullYear()} {siteConfig.brandName}. {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
