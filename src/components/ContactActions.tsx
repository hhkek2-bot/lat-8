"use client";

import { Mail, MessageCircle, Phone } from "lucide-react";
import { buildWhatsAppHref, CONTACTS, type ContactPerson } from "@/data/company";
import { trackContactClick } from "@/lib/analytics";

interface WhatsAppButtonProps {
  contact: ContactPerson;
  customMessage?: string;
  label?: string;
  location: string;
  variant?: "primary" | "whatsapp" | "outline" | "dark";
  className?: string;
}

export function WhatsAppButton({
  contact,
  customMessage,
  label = "WhatsApp",
  location,
  variant = "primary",
  className = "",
}: WhatsAppButtonProps) {
  const href = buildWhatsAppHref(contact, customMessage);

  const variantClasses: Record<NonNullable<WhatsAppButtonProps["variant"]>, string> = {
    primary:
      "bg-[#DC251D] text-white hover:bg-red-700 border border-[#DC251D]",
    whatsapp:
      "bg-slate-900 text-white hover:bg-slate-800 border border-slate-900",
    outline:
      "bg-white text-slate-900 hover:bg-slate-100 border border-slate-300",
    dark:
      "bg-slate-900 text-white hover:bg-slate-800 border border-slate-900",
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackContactClick({
          channel: "whatsapp",
          department: contact.department,
          location,
          label,
        })
      }
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-[15px] font-semibold transition-colors ${variantClasses[variant]} ${className}`}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}

interface PhoneLinkProps {
  contact: ContactPerson;
  location: string;
  label?: string;
  variant?: "button" | "darkButton" | "inline";
  className?: string;
}

export function PhoneLink({
  contact,
  location,
  label,
  variant = "button",
  className = "",
}: PhoneLinkProps) {
  const handleClick = () => {
    trackContactClick({
      channel: "phone",
      department: contact.department,
      location,
      label: label ?? contact.phoneDisplay,
    });
  };

  if (variant === "inline") {
    return (
      <a
        href={contact.phoneHref}
        onClick={handleClick}
        className={`inline-flex items-center gap-2 text-[15px] font-bold text-slate-950 underline-offset-4 hover:text-red-700 hover:underline tabular-nums ${className}`}
      >
        <Phone className="h-4 w-4 shrink-0 text-slate-600" aria-hidden="true" />
        <span>{label ?? contact.phoneDisplay}</span>
      </a>
    );
  }

  const buttonClasses =
    variant === "darkButton"
      ? "bg-slate-900 text-white hover:bg-slate-800 border border-slate-900"
      : "bg-white text-slate-900 hover:bg-slate-100 border border-slate-300";

  return (
    <a
      href={contact.phoneHref}
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-[15px] font-semibold transition-colors tabular-nums ${buttonClasses} ${className}`}
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label ?? contact.phoneDisplay}</span>
    </a>
  );
}

interface EmailLinkProps {
  contact: ContactPerson;
  location: string;
  className?: string;
}

export function EmailLink({ contact, location, className = "" }: EmailLinkProps) {
  return (
    <a
      href={`mailto:${contact.email}`}
      onClick={() =>
        trackContactClick({
          channel: "email",
          department: contact.department,
          location,
          label: contact.email,
        })
      }
      className={`inline-flex max-w-full items-center gap-2 text-sm text-slate-700 underline-offset-4 hover:text-slate-950 hover:underline ${className}`}
    >
      <Mail className="h-4 w-4 shrink-0 text-slate-500" aria-hidden="true" />
      <span className="min-w-0 break-words">{contact.email}</span>
    </a>
  );
}

export function FloatingWhatsApp() {
  const contact = CONTACTS.forklift;
  const href = buildWhatsAppHref(contact);

  return (
    <div className="fixed bottom-4 right-4 z-30 sm:bottom-5 sm:right-6">
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() =>
          trackContactClick({
            channel: "whatsapp",
            department: contact.department,
            location: "floating_button",
            label: "Floating WhatsApp",
          })
        }
        className="inline-flex items-center gap-2 rounded-sm border border-red-800 bg-[#DC251D] px-4 py-2.5 text-sm font-semibold text-white shadow-md transition-colors hover:bg-red-700"
      >
        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp Enquiry</span>
        <span className="sm:hidden">WhatsApp</span>
      </a>
    </div>
  );
}
