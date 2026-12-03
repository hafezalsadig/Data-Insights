"use client";

import { useState, useRef, useEffect } from "react";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";
import { Locale } from "@/lib/i18n";

interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export function AiAssistant({ locale }: { locale: Locale }) {
  const isAr = locale === "ar";
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content: isAr
        ? "مرحبًا بك في Data insights! كيف يمكنني مساعدتك اليوم حول الدورات أو خدمات الاستشارات؟"
        : "Welcome to Data insights! How can I help you today with our courses or consulting services?",
    },
  ]);

  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, open]);

  const suggestions = isAr
    ? ["ما هي الدورات المتاحة؟", "كيف أطلب تدريبًا لفريقي؟"]
    : ["What courses do you offer?", "How do I request team training?"];

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const nextMessages: ChatMessage[] = [
      ...messages,
      { role: "user", content: trimmed },
    ];
    setMessages(nextMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ locale, messages: nextMessages }),
      });

      const data = await res.json();
      if (!res.ok) {
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: isAr
              ? "حدث خطأ أثناء الاتصال بالمساعد الذكي. يرجى المحاولة لاحقًا."
              : "An error occurred while contacting the AI assistant. Please try again.",
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          { role: "assistant", content: data.reply },
        ]);
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: isAr
            ? "تعذّر الاتصال بالخادم. يرجى المحاولة لاحقًا."
            : "Could not reach the server. Please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 end-5 z-50">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={isAr ? "فتح المساعد الذكي" : "Open AI Assistant"}
          className="flex items-center gap-2 rounded-full bg-navy-900 px-4 py-3 text-sm font-semibold text-white shadow-lg ring-2 ring-teal-500/40 transition hover:bg-navy-800"
        >
          <Sparkles className="h-4 w-4 text-teal-400" aria-hidden="true" />
          <span>{isAr ? "المساعد الذكي" : "AI Assistant"}</span>
        </button>
      ) : (
        <div
          role="dialog"
          aria-label={isAr ? "المساعد الذكي" : "AI Assistant"}
          className="flex h-[460px] w-[340px] flex-col overflow-hidden rounded-2xl border border-navy-200 bg-white shadow-2xl sm:w-[380px]"
        >
          <div className="flex items-center justify-between bg-navy-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <MessageSquare
                className="h-4 w-4 text-teal-400"
                aria-hidden="true"
              />
              <span className="text-sm font-bold">
                {isAr ? "مساعد Data insights الذكي" : "Data insights AI Assistant"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label={isAr ? "إغلاق" : "Close"}
              className="rounded-lg p-1 text-navy-200 hover:bg-navy-800 hover:text-white"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div
            ref={listRef}
            className="flex-1 space-y-3 overflow-y-auto bg-navy-50/40 p-4 text-sm"
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`flex ${
                  m.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[85%] whitespace-pre-wrap rounded-xl px-3.5 py-2.5 leading-relaxed ${
                    m.role === "user"
                      ? "bg-navy-900 text-white"
                      : "border border-navy-100 bg-white text-navy-900 shadow-sm"
                  }`}
                >
                  {m.content}
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-xl border border-navy-100 bg-white px-3.5 py-2 text-xs text-navy-500">
                  {isAr ? "جارٍ التفكير..." : "Thinking..."}
                </div>
              </div>
            )}
          </div>

          {messages.length === 1 && (
            <div className="flex flex-wrap gap-1.5 border-t border-navy-100 bg-white px-3 py-2">
              {suggestions.map((s, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => sendMessage(s)}
                  className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-xs font-medium text-teal-800 hover:bg-teal-100"
                >
                  {s}
                </button>
              ))}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendMessage(input);
            }}
            className="flex items-center gap-2 border-t border-navy-100 bg-white p-3"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                isAr ? "اكتب سؤالك هنا..." : "Type your question..."
              }
              className="flex-1 rounded-lg border border-navy-200 px-3 py-2 text-sm text-navy-900 focus:border-teal-600 focus:outline-none"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={isAr ? "إرسال" : "Send"}
              className="rounded-lg bg-teal-600 p-2 text-white transition hover:bg-teal-500 disabled:opacity-50"
            >
              <Send className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
