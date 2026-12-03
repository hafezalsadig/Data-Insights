"use client";

import { useState } from "react";
import { X, CheckCircle2, AlertCircle } from "lucide-react";
import { Locale, getDictionary } from "@/lib/i18n";

export function CourseInterestModal({
  courseId,
  courseTitle,
  locale,
  isDemoMode,
}: {
  courseId: string;
  courseTitle: string;
  locale: Locale;
  isDemoMode: boolean;
}) {
  const t = getDictionary(locale);
  const [open, setOpen] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "demo" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/course-interest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          courseId,
          locale,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(
          res.status === 400 ? t.forms.validationError : t.forms.serverError
        );
        return;
      }

      if (data.demoMode) {
        setStatus("demo");
      } else {
        setStatus("success");
      }
      setFullName("");
      setEmail("");
    } catch {
      setStatus("error");
      setErrorMsg(t.forms.serverError);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => {
          setOpen(true);
          setStatus("idle");
          setErrorMsg("");
        }}
        className="w-full rounded-lg bg-teal-600 px-6 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition hover:bg-teal-500"
      >
        {t.courses.registerInterest}
      </button>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="interest-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/60 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={t.nav.menuClose}
              className="absolute top-4 end-4 rounded-lg p-1.5 text-navy-500 hover:bg-navy-50 hover:text-navy-900"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <h2
              id="interest-modal-title"
              className="text-xl font-bold text-navy-900"
            >
              {t.courses.interestFormTitle}
            </h2>
            <p className="mt-1.5 text-sm text-navy-600">
              {t.courses.interestFormSubtitle}
            </p>

            {isDemoMode && (
              <div className="mt-3 rounded-lg bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800 border border-amber-200">
                {t.forms.demoModeBadge}
              </div>
            )}

            {status === "success" || status === "demo" ? (
              <div className="mt-6 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm text-teal-900">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  <p>
                    {status === "demo"
                      ? t.forms.demoModeSuccess
                      : t.courses.interestSuccess}
                  </p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-navy-700">
                    {t.courses.selectedCourse}
                  </label>
                  <input
                    type="text"
                    value={courseTitle}
                    readOnly
                    className="mt-1 w-full rounded-lg border border-navy-200 bg-navy-50 px-3 py-2 text-sm font-medium text-navy-800"
                  />
                </div>

                <div>
                  <label
                    htmlFor="interest-name"
                    className="block text-xs font-semibold text-navy-700"
                  >
                    {t.courses.fullName}
                  </label>
                  <input
                    id="interest-name"
                    type="text"
                    required
                    minLength={2}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="interest-email"
                    className="block text-xs font-semibold text-navy-700"
                  >
                    {t.courses.email}
                  </label>
                  <input
                    id="interest-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-xs text-red-700">
                    <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-lg bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
                >
                  {status === "submitting"
                    ? t.courses.submitting
                    : t.courses.submitInterest}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
