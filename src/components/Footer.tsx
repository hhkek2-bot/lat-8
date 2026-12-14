import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Clock, Phone, Globe, Printer, MessageCircle } from "lucide-react";
import { buildWhatsAppHref, COMPANY_INFO, CONTACTS, MAIN_NAVIGATION } from "@/data/company";

export function Footer() {
  const currentYear = 2026;

  return (
    <footer className="border-t border-slate-800 bg-[#020617] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-flex items-center gap-3.5 text-white">
              <span className="inline-flex shrink-0 items-center rounded-sm bg-white px-2 py-1.5">
                <Image
                  src={COMPANY_INFO.logoPath}
                  alt={`${COMPANY_INFO.displayName} logo`}
                  width={2233}
                  height={964}
                  loading="eager"
                  className="h-9 w-auto shrink-0"
                />
              </span>
              <span>
                <span className="block font-display text-lg font-bold text-white">
                  {COMPANY_INFO.displayName}
                </span>
                <span className="block text-xs font-semibold text-red-400">
                  {COMPANY_INFO.tagline}
                </span>
              </span>
            </Link>
            <p className="mt-4 text-[15px] leading-relaxed text-slate-200">
              {COMPANY_INFO.legalName} ({COMPANY_INFO.registrationNo}) provides forklifts from 2T
              to 23T, machinery shifting, low loaders, truck with crane (TWC), hydraulic tail-lifts
              and industrial warehousing.
            </p>
            <p className="mt-3 text-[13px] text-slate-300">
              {COMPANY_INFO.coverageStatement}
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {MAIN_NAVIGATION.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-red-400"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 flex flex-wrap items-center gap-2.5 text-xs font-medium text-slate-300">
              <Link href="/" className="hover:text-white">
                English
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link href="/ms/" className="hover:text-white">
                Bahasa Malaysia
              </Link>
              <span aria-hidden="true">&middot;</span>
              <Link href="/zh/" className="hover:text-white">
                中文
              </Link>
            </p>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              <li>
                <Link
                  href="/forklift-rental/#2-5-ton"
                  className="text-slate-300 transition-colors hover:text-red-400"
                >
                  2T–5T Forklift Rental
                </Link>
              </li>
              <li>
                <Link
                  href="/forklift-rental/#6-ton"
                  className="text-slate-300 transition-colors hover:text-red-400"
                >
                  6 Ton &amp; 8 Ton Forklifts
                </Link>
              </li>
              <li>
                <Link
                  href="/forklift-rental/#10-ton"
                  className="text-slate-300 transition-colors hover:text-red-400"
                >
                  10 Ton &amp; 15 Ton Forklifts
                </Link>
              </li>
              <li>
                <Link
                  href="/forklift-rental/#18-ton"
                  className="text-slate-300 transition-colors hover:text-red-400"
                >
                  18 Ton &amp; 23 Ton Forklifts
                </Link>
              </li>
              <li>
                <Link
                  href="/transportation/"
                  className="text-slate-300 transition-colors hover:text-red-400"
                >
                  Low Loaders, TWC &amp; Tail-Lifts
                </Link>
              </li>
              <li>
                <Link
                  href="/storage-warehousing/"
                  className="text-slate-300 transition-colors hover:text-red-400"
                >
                  Industrial Storage &amp; Warehousing
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-white">
              Office &amp; Operations
            </h2>
            <ul className="mt-4 space-y-3 text-[15px]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.address.googleMapsHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-white"
                >
                  {COMPANY_INFO.address.full}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <div className="space-y-1 tabular-nums">
                  <a
                    href={CONTACTS.forklift.phoneHref}
                    className="block text-slate-200 hover:text-white"
                  >
                    {COMPANY_INFO.generalPhoneDisplay} (WhatsApp / Mobile)
                  </a>
                  <span className="block text-[13px] text-slate-300">
                    Office: {COMPANY_INFO.officePhoneSummary}
                  </span>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Printer className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span className="text-[14px] text-slate-300 tabular-nums">
                  Fax: {COMPANY_INFO.faxDisplay}
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <div className="space-y-1">
                  <a
                    href={`mailto:${COMPANY_INFO.generalEmail}`}
                    className="block break-words text-slate-200 hover:text-white"
                  >
                    {COMPANY_INFO.generalEmail}
                  </a>
                  <a
                    href={`mailto:${COMPANY_INFO.secondaryEmail}`}
                    className="block break-words text-[13px] text-slate-300 hover:text-white"
                  >
                    {COMPANY_INFO.secondaryEmail}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe className="h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <a
                  href={COMPANY_INFO.webstore.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-200 hover:text-white"
                >
                  Online Webstore (store.lat-8.com)
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                <span className="text-slate-300">{COMPANY_INFO.operatingHours.summary}</span>
              </li>
              <li className="pt-2">
                <a
                  href={buildWhatsAppHref(CONTACTS.forklift)}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ga-location="footer_whatsapp"
                  data-ga-department="Forklift Rental"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#DC251D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp {COMPANY_INFO.generalPhoneDisplay}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear} {COMPANY_INFO.legalName} ({COMPANY_INFO.registrationNo}). All
            rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/forklift-rental/" className="hover:text-white">
              2T–23T Forklift Fleet
            </Link>
            <Link href="/contact-us/" className="hover:text-white">
              Contact Directory
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
