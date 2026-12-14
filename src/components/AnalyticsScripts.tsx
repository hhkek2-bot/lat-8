"use client";

import { useEffect } from "react";
import Script from "next/script";
import { GA_MEASUREMENT_ID, trackAnalyticsEvent } from "@/lib/analytics";

function classifyDepartment(href: string, explicitDepartment?: string | null): string {
  if (explicitDepartment) return explicitDepartment;
  const lower = href.toLowerCase();
  if (lower.includes("forklift") || lower.includes("2t") || lower.includes("ton")) {
    return "Forklift Rental";
  }
  if (lower.includes("trailer") || lower.includes("crane") || lower.includes("transport")) {
    return "Transportation";
  }
  if (lower.includes("storage") || lower.includes("warehousing")) {
    return "Storage & Warehousing";
  }
  if (lower.includes("03337") || lower.includes("hi@malaysiaforkliftrental")) {
    return "General Enquiries";
  }
  return "Lian Ann Operations";
}

export function AnalyticsScripts() {
  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a");
      if (!anchor) return;

      const href = (anchor.getAttribute("href") || "").trim();
      if (!href) return;

      const lower = href.toLowerCase();
      const pagePath = window.location.pathname;
      const linkText = (anchor.textContent || "").trim().slice(0, 80);
      const uiLocation = anchor.getAttribute("data-ga-location") || "link";
      const department = classifyDepartment(href, anchor.getAttribute("data-ga-department"));

      if (lower.includes("wa.me/") || lower.includes("api.whatsapp.com")) {
        trackAnalyticsEvent("whatsapp_click", {
          event_category: "lead_enquiry",
          department,
          ui_location: uiLocation,
          link_text: linkText,
          page_path: pagePath,
        });
      } else if (lower.startsWith("tel:")) {
        trackAnalyticsEvent("phone_click", {
          event_category: "lead_enquiry",
          department,
          ui_location: uiLocation,
          link_text: linkText,
          page_path: pagePath,
        });
      } else if (lower.startsWith("mailto:")) {
        trackAnalyticsEvent("email_click", {
          event_category: "lead_enquiry",
          department,
          ui_location: uiLocation,
          link_text: linkText,
          page_path: pagePath,
        });
      } else if (lower.includes("store.lat-8.com")) {
        trackAnalyticsEvent("store_click", {
          event_category: "webstore",
          ui_location: uiLocation,
          link_text: linkText,
          link_url: href,
          page_path: pagePath,
        });
      }
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  if (!GA_MEASUREMENT_ID) {
    return null;
  }

  return (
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
          gtag('config', '${GA_MEASUREMENT_ID}', {
            anonymize_ip: true,
            linker: {
              domains: ['lat-8.com', 'store.lat-8.com']
            }
          });
        `}
      </Script>
    </>
  );
}
