"use client";

import { useState, useSyncExternalStore } from "react";
import Script from "next/script";
import { CONSENT_STORAGE_KEY, GA_MEASUREMENT_ID } from "@/lib/analytics";

type ConsentChoice = "accepted" | "declined" | "unset";

const emptySubscribe = () => () => {};

function getStoredConsent(): ConsentChoice {
  if (typeof window === "undefined") return "unset";
  try {
    const saved = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (saved === "accepted" || saved === "declined") return saved;
  } catch {
    // Ignore storage read errors
  }
  return "unset";
}

export function AnalyticsScripts() {
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const storedConsent = useSyncExternalStore(
    emptySubscribe,
    getStoredConsent,
    () => "unset" as ConsentChoice
  );
  const [overrideConsent, setOverrideConsent] = useState<ConsentChoice | null>(null);

  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  const effectiveConsent = overrideConsent ?? storedConsent;

  const saveChoice = (choice: "accepted" | "declined") => {
    setOverrideConsent(choice);
    try {
      window.localStorage.setItem(CONSENT_STORAGE_KEY, choice);
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <>
      {effectiveConsent === "accepted" && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${GA_MEASUREMENT_ID}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {isClient && effectiveConsent === "unset" && (
        <aside
          aria-label="Analytics consent notice"
          className="fixed bottom-4 left-4 right-4 z-40 mx-auto max-w-xl rounded-md border border-slate-700 bg-slate-900 p-4 text-slate-100 shadow-lg sm:right-auto"
        >
          <p className="text-xs leading-relaxed text-slate-200">
            We use basic website analytics to understand service enquiries and improve page
            performance.
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => saveChoice("accepted")}
              className="rounded bg-[#DC251D] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700"
            >
              Accept Analytics
            </button>
            <button
              type="button"
              onClick={() => saveChoice("declined")}
              className="rounded border border-slate-600 px-3 py-1.5 text-xs font-medium text-slate-200 transition-colors hover:border-slate-400"
            >
              Decline
            </button>
          </div>
        </aside>
      )}
    </>
  );
}
