"use client";

import { useState } from "react";
import { CheckCircle2, AlertCircle } from "lucide-react";
import { Locale, getDictionary } from "@/lib/i18n";

export function ContactForm({
  locale,
  isDemoMode,
}: {
  locale: Locale;
  isDemoMode: boolean;
}) {
  const t = getDictionary(locale);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "demo" | "error"
  >("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          subject,
          message,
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
      setEmail("");
      setSubject("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg(t.forms.serverError);
    }
  };

  return (
    <div className="rounded-2xl border border-navy-100 bg-white p-6 shadow-sm sm:p-8">
      <h2 className="text-2xl font-bold text-navy-900">
        {t.contact.formTitle}
      </h2>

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
                : t.contact.contactSuccess}
            </p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="block text-xs font-semibold text-navy-700"
              >
                {t.contact.fullName}
              </label>
              <input
                id="contact-name"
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
                htmlFor="contact-email"
                className="block text-xs font-semibold text-navy-700"
              >
                {t.contact.email}
              </label>
              <input
                id="contact-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="block text-xs font-semibold text-navy-700"
            >
              {t.contact.subject}
            </label>
            <input
              id="contact-subject"
              type="text"
              required
              minLength={2}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="block text-xs font-semibold text-navy-700"
            >
              {t.contact.message}
            </label>
            <textarea
              id="contact-message"
              required
              minLength={10}
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="mt-1 w-full rounded-lg border border-navy-200 px-3 py-2.5 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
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
            className="rounded-lg bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-800 disabled:opacity-60"
          >
            {status === "submitting"
              ? t.courses.submitting
              : t.contact.sendMessage}
          </button>
        </form>
      )}
    </div>
  );
}
