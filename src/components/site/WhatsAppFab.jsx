"use client";

import { usePathname } from "next/navigation";
import { DEFAULT_WHATSAPP_PREFILL, whatsappHref } from "@/lib/siteContact";

export default function WhatsAppFab() {
  const pathname = usePathname();
  if (pathname?.startsWith("/admin")) return null;

  return (
    <a
      href={whatsappHref(DEFAULT_WHATSAPP_PREFILL)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      data-cursor="WhatsApp"
      className="fixed bottom-6 right-5 z-50 inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#1F2327] px-4 py-3 text-[var(--color-fog)] shadow-[0_18px_50px_rgba(0,0,0,0.45)] transition hover:-translate-y-0.5 hover:border-[color-mix(in_oklab,#D9D9D9_35%,transparent)] hover:bg-[#2E3137] md:bottom-8 md:right-8"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#25D366] text-[#0B0D0F]">
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden>
          <path d="M20.52 3.48A11.8 11.8 0 0 0 12.04 0C5.5 0 .2 5.3.2 11.84c0 2.09.55 4.12 1.6 5.92L0 24l6.4-1.67a11.8 11.8 0 0 0 5.64 1.44h.01c6.54 0 11.84-5.3 11.84-11.84 0-3.16-1.23-6.13-3.37-8.45ZM12.05 21.15h-.01a9.3 9.3 0 0 1-4.74-1.3l-.34-.2-3.8.99 1.02-3.7-.22-.38a9.3 9.3 0 0 1-1.43-4.96c0-5.14 4.18-9.32 9.33-9.32a9.27 9.27 0 0 1 9.31 9.32c0 5.14-4.18 9.31-9.32 9.31Zm5.1-6.98c-.28-.14-1.65-.81-1.9-.9-.26-.1-.45-.14-.64.14-.19.27-.73.9-.9 1.09-.16.18-.33.21-.61.07-.28-.14-1.18-.43-2.25-1.38-.83-.74-1.39-1.65-1.55-1.93-.16-.28-.02-.43.12-.57.13-.13.28-.33.42-.5.14-.16.19-.28.28-.47.1-.19.05-.35-.02-.5-.07-.14-.64-1.54-.88-2.1-.23-.56-.47-.48-.64-.49h-.55c-.19 0-.5.07-.76.35-.26.28-1 1-1 2.43s1.02 2.82 1.16 3.01c.14.19 2.01 3.07 4.87 4.3.68.29 1.21.47 1.62.6.68.21 1.3.18 1.79.11.55-.08 1.65-.67 1.88-1.32.23-.65.23-1.2.16-1.32-.07-.11-.26-.18-.54-.32Z" />
        </svg>
      </span>
      <span className="hidden pr-1 font-body text-xs uppercase tracking-[0.18em] sm:inline">
        WhatsApp
      </span>
    </a>
  );
}
