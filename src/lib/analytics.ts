export type ContactChannel = "whatsapp" | "phone" | "email";

export interface ContactClickPayload {
  channel: ContactChannel;
  department: string;
  location: string;
  label?: string;
}

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() || "";

export const GSC_VERIFICATION =
  process.env.NEXT_PUBLIC_GSC_VERIFICATION?.trim() || "";

export const CONSENT_STORAGE_KEY = "hfl_analytics_consent_v1";

export function trackContactClick(payload: ContactClickPayload): void {
  if (typeof window === "undefined") return;
  if (typeof window.gtag !== "function") return;

  const eventName =
    payload.channel === "whatsapp"
      ? "whatsapp_click"
      : payload.channel === "phone"
        ? "phone_click"
        : "email_click";

  window.gtag("event", eventName, {
    event_category: "lead_enquiry",
    department: payload.department,
    ui_location: payload.location,
    event_label: payload.label ?? payload.department,
  });
}
