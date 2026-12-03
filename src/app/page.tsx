import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { defaultLocale, isValidLocale } from "@/lib/i18n";

export default async function RootPage() {
  const cookieStore = await cookies();
  const savedLocale = cookieStore.get("NEXT_LOCALE")?.value;
  const targetLocale =
    savedLocale && isValidLocale(savedLocale) ? savedLocale : defaultLocale;

  redirect(`/${targetLocale}`);
}
