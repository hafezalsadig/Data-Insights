"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, AlertCircle, ShieldAlert } from "lucide-react";
import { Locale, getDictionary } from "@/lib/i18n";

export interface ServiceOption {
  id: string;
  slug: string;
  titleAr: string;
  titleEn: string;
}

export function ConsultationForm({
  services,
  locale,
  initialServiceSlug,
  isDemoMode,
}: {
  services: ServiceOption[];
  locale: Locale;
  initialServiceSlug?: string;
  isDemoMode: boolean;
}) {
  const t = getDictionary(locale);

  const findServiceId = (slug?: string) => {
    if (!slug) return "";
    return services.find((s) => s.slug === slug)?.id || "";
  };

  const [fullName, setFullName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [serviceId, setServiceId] = useState(() =>
    findServiceId(initialServiceSlug)
  );
  const [needDescription, setNeedDescription] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "demo" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const matched = findServiceId(initialServiceSlug);
    if (matched) setServiceId(matched);
  }, [initialServiceSlug, services]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/consultations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          organization,
          email,
          serviceId,
          needDescription,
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

      setStatus(data.demoMode ? "demo" : "success");
      setFullName("");
      setOrganization("");
      setEmail("");
      setNeedDescription("");
    } catch {
      setStatus("error");
      setErrorMsg(t.forms.serverError);
    }
  };

  return (
    <div
      id="consultation-form"
      className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8"
    >
      <h2 className="text-2xl font-bold text-navy-900">
        {t.consulting.formTitle}
      </h2>
      <p className="mt-2 text-sm text-navy-600">{t.consulting.formSubtitle}</p>

      {isDemoMode && (
        <div className="mt-4 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-800">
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
                : t.consulting.requestSuccess}
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="consult-name"
                className="block text-xs font-semibold text-navy-700"
              >
                {t.consulting.fullName}
              </label>
              <input
                id="consult-name"
                type="text"
                required
                minLength={2}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="consult-org"
                className="block text-xs font-semibold text-navy-700"
              >
                {t.consulting.organization}
              </label>
              <input
                id="consult-org"
                type="text"
                required
                minLength={2}
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="consult-email"
                className="block text-xs font-semibold text-navy-700"
              >
                {t.consulting.email}
              </label>
              <input
                id="consult-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="consult-service"
                className="block text-xs font-semibold text-navy-700"
              >
                {t.consulting.service}
              </label>
              <select
                id="consult-service"
                required
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                className="mt-1 w-full rounded-lg border border-navy-200 bg-white px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
              >
                <option value="">{t.consulting.selectService}</option>
                {services.map((s) => (
                  <option key={s.id} value={s.id}>
                    {locale === "ar" ? s.titleAr : s.titleEn}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor="consult-need"
              className="block text-xs font-semibold text-navy-700"
            >
              {t.consulting.needDescription}
            </label>
            <textarea
              id="consult-need"
              required
              minLength={10}
              rows={4}
              value={needDescription}
              onChange={(e) => setNeedDescription(e.target.value)}
              placeholder={t.consulting.needPlaceholder}
              className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-900 placeholder:text-navy-400 focus:border-teal-600 focus:outline-none"
            />
            <p className="mt-1.5 flex items-center gap-1.5 text-xs text-navy-500">
              <ShieldAlert className="h-3.5 w-3.5 text-teal-600" aria-hidden="true" />
              <span>{t.consulting.privacyNote}</span>
            </p>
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
            className="rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
          >
            {status === "submitting"
              ? t.courses.submitting
              : t.consulting.submitRequest}
          </button>
        </form>
      )}
    </div>
  );
}
