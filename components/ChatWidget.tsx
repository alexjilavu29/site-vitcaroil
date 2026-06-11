"use client";

import { useState } from "react";
import { site, whatsappLink } from "@/lib/site";
import type { Dictionary } from "@/lib/i18n";

interface ChatWidgetProps {
  dict: Dictionary["chat"];
}

/**
 * Widget de contact intenționat discret: nu se deschide niciodată singur,
 * nu afișează ferestre pop-up — clientul decide când inițiază conversația.
 * (Cerință explicită a beneficiarului: fără chat box insistent.)
 */
export default function ChatWidget({ dict }: ChatWidgetProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-30 flex flex-col items-end gap-3">
      {open && (
        <div className="w-72 overflow-hidden rounded-2xl border border-petrol-200 bg-white shadow-2xl shadow-petrol-950/20">
          <div className="bg-petrol-900 bg-flow px-5 py-4">
            <p className="font-display text-base font-bold text-white">{dict.title}</p>
            <p className="mt-1 text-xs leading-relaxed text-petrol-200/85">{dict.text}</p>
          </div>
          <div className="space-y-2 p-4">
            <a
              href={whatsappLink(dict.defaultMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 rounded-lg border border-petrol-100 px-4 py-3 text-sm font-medium text-petrol-900 transition-colors hover:border-gold-400 hover:bg-gold-50"
            >
              <WhatsAppIcon className="h-5 w-5 text-petrol-600" />
              {dict.whatsapp}
            </a>
            <a
              href={site.phoneHref}
              className="flex items-center gap-3 rounded-lg border border-petrol-100 px-4 py-3 text-sm font-medium text-petrol-900 transition-colors hover:border-gold-400 hover:bg-gold-50"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-petrol-600">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.5 5.5C2.5 4.4 3.4 3.5 4.5 3.5h2.6c.5 0 .9.3 1 .8l1 3.4c.1.4 0 .8-.3 1.1L7.4 10.2a13 13 0 0 0 6.4 6.4l1.4-1.4c.3-.3.7-.4 1.1-.3l3.4 1c.5.1.8.5.8 1v2.6c0 1.1-.9 2-2 2A16.5 16.5 0 0 1 2.5 5.5Z"
                />
              </svg>
              {dict.call} · {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="flex items-center gap-3 rounded-lg border border-petrol-100 px-4 py-3 text-sm font-medium text-petrol-900 transition-colors hover:border-gold-400 hover:bg-gold-50"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-petrol-600">
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path strokeLinecap="round" d="m3.5 7 8.5 6 8.5-6" />
              </svg>
              {dict.email}
            </a>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={dict.label}
        className="group flex items-center gap-2.5 rounded-full bg-petrol-900 py-3 pl-4 pr-5 text-sm font-semibold text-white shadow-xl shadow-petrol-950/30 ring-1 ring-gold-500/40 transition-all hover:bg-petrol-800 hover:ring-gold-400"
      >
        {open ? (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5 text-gold-300">
            <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" className="h-5 w-5 text-gold-300">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 12a8 8 0 0 1-8 8H4.6c-.9 0-1.4-1-.9-1.7l1.3-1.8A8 8 0 1 1 21 12Z"
            />
            <path strokeLinecap="round" d="M8.5 10.5h7M8.5 13.5h4.5" />
          </svg>
        )}
        <span className="hidden sm:inline">{dict.label}</span>
      </button>
    </div>
  );
}

function WhatsAppIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18.2c-1.6 0-3.1-.4-4.4-1.2l-.3-.2-3 .8.8-2.9-.2-.3a8.2 8.2 0 1 1 7.1 3.8Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1-.2.2-.6.8-.8 1-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4 0-.5.2-.7l.5-.6c.1-.2.1-.4 0-.5l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.2.3-.9.9-.9 2.2s.9 2.5 1.1 2.7c.1.2 1.8 2.8 4.4 3.9.6.3 1.1.4 1.5.5.6.2 1.2.2 1.6.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2 0-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}
