"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowLeft, ArrowRight, RotateCcw } from "lucide-react";
import { Locale, getDictionary } from "@/lib/i18n";

export interface CourseItem {
  id: string;
  slug: string;
  categoryKey: string;
  categoryAr: string;
  categoryEn: string;
  levelKey: string;
  levelAr: string;
  levelEn: string;
  titleAr: string;
  titleEn: string;
  summaryAr: string;
  summaryEn: string;
  durationAr: string;
  durationEn: string;
  imageUrl: string;
}

export function CoursesCatalog({
  courses,
  locale,
}: {
  courses: CourseItem[];
  locale: Locale;
}) {
  const t = getDictionary(locale);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [level, setLevel] = useState("all");
  const ArrowIcon = locale === "ar" ? ArrowLeft : ArrowRight;

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of courses) {
      map.set(c.categoryKey, locale === "ar" ? c.categoryAr : c.categoryEn);
    }
    return Array.from(map.entries());
  }, [courses, locale]);

  const levels = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of courses) {
      map.set(c.levelKey, locale === "ar" ? c.levelAr : c.levelEn);
    }
    return Array.from(map.entries());
  }, [courses, locale]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((c) => {
      if (category !== "all" && c.categoryKey !== category) return false;
      if (level !== "all" && c.levelKey !== level) return false;
      if (!q) return true;
      const title = (locale === "ar" ? c.titleAr : c.titleEn).toLowerCase();
      const summary = (
        locale === "ar" ? c.summaryAr : c.summaryEn
      ).toLowerCase();
      const cat = (locale === "ar" ? c.categoryAr : c.categoryEn).toLowerCase();
      return title.includes(q) || summary.includes(q) || cat.includes(q);
    });
  }, [courses, category, level, query, locale]);

  const reset = () => {
    setQuery("");
    setCategory("all");
    setLevel("all");
  };

  return (
    <div>
      {/* Search and Filters */}
      <div
        role="region"
        aria-label={t.courses.filterLabel}
        className="grid gap-4 rounded-xl border border-navy-100 bg-navy-50/60 p-4 sm:grid-cols-3"
      >
        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 h-4 w-4 -translate-y-1/2 text-navy-400 start-3"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.courses.searchPlaceholder}
            aria-label={t.courses.searchPlaceholder}
            className="w-full rounded-lg border border-navy-200 bg-white py-2.5 pe-3 ps-9 text-sm text-navy-900 placeholder:text-navy-400 focus:border-teal-600 focus:outline-none"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          aria-label={t.courses.allCategories}
          className="w-full rounded-lg border border-navy-200 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
        >
          <option value="all">{t.courses.allCategories}</option>
          {categories.map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <select
          value={level}
          onChange={(e) => setLevel(e.target.value)}
          aria-label={t.courses.allLevels}
          className="w-full rounded-lg border border-navy-200 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
        >
          <option value="all">{t.courses.allLevels}</option>
          {levels.map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </div>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="mt-10 rounded-xl border border-navy-100 bg-white p-10 text-center">
          <p className="text-navy-700">{t.courses.noResults}</p>
          <button
            type="button"
            onClick={reset}
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white hover:bg-navy-800"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>{t.courses.resetFilters}</span>
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((course) => (
            <Link
              key={course.id}
              href={`/${locale}/courses/${course.slug}`}
              className="group flex flex-col overflow-hidden rounded-xl border border-navy-100 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-teal-500 hover:shadow-md"
            >
              <img
                src={course.imageUrl}
                alt={locale === "ar" ? course.titleAr : course.titleEn}
                className="h-44 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                  <span className="rounded-md bg-teal-50 px-2.5 py-1 text-teal-700">
                    {locale === "ar" ? course.categoryAr : course.categoryEn}
                  </span>
                  <span className="text-navy-500">
                    {locale === "ar" ? course.levelAr : course.levelEn}
                  </span>
                </div>
                <h2 className="mt-3 text-lg font-bold text-navy-900 group-hover:text-teal-700">
                  {locale === "ar" ? course.titleAr : course.titleEn}
                </h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-600">
                  {locale === "ar" ? course.summaryAr : course.summaryEn}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-navy-100 pt-3 text-xs text-navy-500">
                  <span>
                    {locale === "ar" ? course.durationAr : course.durationEn}
                  </span>
                  <span className="inline-flex items-center gap-1 font-semibold text-teal-700">
                    <span>{t.courses.viewDetails}</span>
                    <ArrowIcon className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
