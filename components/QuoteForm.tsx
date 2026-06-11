"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

interface QuoteFormProps {
  dict: Dictionary["contact"];
}

/**
 * Cererea de ofertă se trimite prin canalele preferate de client
 * (WhatsApp sau email) — site-ul nu stochează date personale.
 */
export default function QuoteForm({ dict }: QuoteFormProps) {
  const [name, setName] = useState("");
  const [type, setType] = useState<"b2c" | "b2b">("b2c");
  const [message, setMessage] = useState("");

  const typeLabel = type === "b2b" ? dict.formTypeB2B : dict.formTypeB2C;
  const body = `${dict.formTitle}\n${dict.formName}: ${name}\n${dict.formType}: ${typeLabel}\n\n${message}`;

  const inputClass =
    "w-full rounded-lg border border-petrol-200 bg-white px-4 py-3 text-base text-petrol-950 placeholder:text-petrol-400 focus:border-gold-500 focus:outline-none focus:ring-2 focus:ring-gold-400/40";

  return (
    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
      <label className="block">
        <span className="kicker text-petrol-500">{dict.formName}</span>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={dict.formNamePlaceholder}
          className={`mt-2 ${inputClass}`}
        />
      </label>

      <fieldset>
        <legend className="kicker text-petrol-500">{dict.formType}</legend>
        <div className="mt-2 grid grid-cols-2 gap-3">
          {(["b2c", "b2b"] as const).map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setType(t)}
              className={`rounded-lg border px-4 py-3 text-sm font-semibold transition-colors ${
                type === t
                  ? "border-gold-500 bg-gold-100 text-gold-800"
                  : "border-petrol-200 text-petrol-600 hover:border-gold-400"
              }`}
              aria-pressed={type === t}
            >
              {t === "b2c" ? dict.formTypeB2C : dict.formTypeB2B}
            </button>
          ))}
        </div>
      </fieldset>

      <label className="block">
        <span className="kicker text-petrol-500">{dict.formMessage}</span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={dict.formMessagePlaceholder}
          rows={5}
          className={`mt-2 ${inputClass}`}
        />
      </label>

      <div className="flex flex-wrap gap-3">
        <a
          href={whatsappLink(body)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center rounded-md bg-petrol-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-petrol-700"
        >
          {dict.formSendWhatsApp}
        </a>
        <a
          href={`mailto:${site.email}?subject=${encodeURIComponent(dict.formTitle)}&body=${encodeURIComponent(body)}`}
          className="inline-flex flex-1 items-center justify-center rounded-md bg-gold-500 px-6 py-3.5 text-sm font-semibold text-petrol-950 transition-colors hover:bg-gold-400"
        >
          {dict.formSendEmail}
        </a>
      </div>
      <p className="text-xs leading-relaxed text-petrol-500">{dict.formNote}</p>
    </form>
  );
}
