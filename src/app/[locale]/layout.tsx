import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary, getDirection, isValidLocale, Locale } from "@/lib/i18n";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { AiAssistant } from "@/components/AiAssistant";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const t = getDictionary(locale);

  return {
    title: {
      default: `${t.brand} | ${t.home.heroTitle}`,
      template: `%s | ${t.brand}`,
    },
    description: t.home.heroSubtitle,
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const typedLocale: Locale = locale;
  const dir = getDirection(typedLocale);
  const fontClass = typedLocale === "ar" ? "font-cairo" : "font-inter";

  return (
    <div lang={typedLocale} dir={dir} className={`min-h-screen flex flex-col ${fontClass}`}>
      <Navbar locale={typedLocale} />
      <main className="flex-1">{children}</main>
      <Footer locale={typedLocale} />
      <AiAssistant locale={typedLocale} />
    </div>
  );
}
