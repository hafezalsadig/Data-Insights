"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Globe } from "lucide-react";
import { Locale } from "@/lib/i18n";

export function LanguageSwitcher({
  locale,
  label,
}: {
  locale: Locale;
  label: string;
}) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const router = useRouter();

  const targetLocale: Locale = locale === "ar" ? "en" : "ar";

  const handleSwitch = () => {
    document.cookie = `NEXT_LOCALE=${targetLocale}; path=/; max-age=31536000; SameSite=Lax`;
    try {
      localStorage.setItem("NEXT_LOCALE", targetLocale);
    } catch {
      // ignore storage errors
    }

    const segments = pathname.split("/");
    if (segments[1] === "ar" || segments[1] === "en") {
      segments[1] = targetLocale;
    } else {
      segments.splice(1, 0, targetLocale);
    }

    const nextPath = segments.join("/") || `/${targetLocale}`;
    const query = searchParams.toString();
    router.push(query ? `${nextPath}?${query}` : nextPath);
  };

  return (
    <button
      type="button"
      onClick={handleSwitch}
      aria-label={
        locale === "ar" ? "Switch language to English" : "تبديل اللغة إلى العربية"
      }
      className="inline-flex items-center gap-1.5 rounded-lg border border-navy-200 bg-white px-3 py-1.5 text-sm font-semibold text-navy-900 shadow-sm transition hover:border-teal-600 hover:text-teal-700"
    >
      <Globe className="h-4 w-4 text-teal-600" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}
