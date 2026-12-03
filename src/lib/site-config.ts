export const siteConfig = {
  brandName: "Data insights",
  logoText: "Data insights",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@datainsights.example",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE || "+966 50 000 0000",
  locationAr: "الرياض، المملكة العربية السعودية (تدريب حضوري وعن بُعد)",
  locationEn: "Riyadh, Saudi Arabia (In-person & Live Online)",
  workingHoursAr: "الأحد – الخميس، 9:00 صباحًا – 5:00 مساءً",
  workingHoursEn: "Sunday – Thursday, 9:00 AM – 5:00 PM",
  socials: {
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
    x: process.env.NEXT_PUBLIC_SOCIAL_X || "",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "",
  },
  isPersistenceDisabled: process.env.DISABLE_DB_WRITES === "true",
};
