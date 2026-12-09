"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, MessageCircle, Phone, ShoppingBag, X } from "lucide-react";
import { buildWhatsAppHref, COMPANY_INFO, CONTACTS, MAIN_NAVIGATION } from "@/data/company";
import { trackContactClick } from "@/lib/analytics";

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  const primaryContact = CONTACTS.forklift;
  const whatsappHref = buildWhatsAppHref(primaryContact);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex shrink-0 items-center gap-3 text-slate-950"
          onClick={() => setMenuOpen(false)}
        >
          <Image
            src={COMPANY_INFO.logoPath}
            alt={`${COMPANY_INFO.displayName} logo`}
            width={2233}
            height={964}
            priority
            className="h-10 w-auto shrink-0 sm:h-11"
          />
          <span className="flex flex-col leading-tight whitespace-nowrap">
            <span className="font-display text-lg font-bold tracking-tight text-slate-950 xl:text-xl">
              {COMPANY_INFO.displayName}
            </span>
            <span className="text-xs font-semibold text-red-700">
              {COMPANY_INFO.tagline}
            </span>
          </span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-0.5 xl:flex xl:gap-1">
          {MAIN_NAVIGATION.map((item) => {
            const isActive =
              item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap px-2.5 py-2 text-sm transition-colors xl:px-3 xl:text-[15px] ${
                  isActive
                    ? "font-bold text-slate-950 underline decoration-[#DC251D] decoration-2 underline-offset-8"
                    : "font-medium text-slate-700 hover:text-slate-950"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden shrink-0 items-center gap-2.5 xl:flex">
          <a
            href={primaryContact.phoneHref}
            onClick={() =>
              trackContactClick({
                channel: "phone",
                department: primaryContact.department,
                location: "header",
              })
            }
            className="hidden items-center gap-1.5 whitespace-nowrap text-sm font-semibold text-slate-900 hover:text-red-700 tabular-nums 2xl:inline-flex"
          >
            <Phone className="h-4 w-4 shrink-0 text-red-700" aria-hidden="true" />
            <span>{primaryContact.phoneDisplay}</span>
          </a>
          <a
            href={COMPANY_INFO.webstore.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-900 transition-colors hover:border-slate-900 hover:bg-slate-50 xl:px-3.5 xl:text-[15px]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0 text-[#DC251D]" aria-hidden="true" />
            <span>Webstore</span>
          </a>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackContactClick({
                channel: "whatsapp",
                department: primaryContact.department,
                location: "header",
              })
            }
            className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-sm bg-[#DC251D] px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 xl:px-4 xl:text-[15px]"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>
        </div>

        <button
          type="button"
          className="inline-flex items-center justify-center rounded-sm border border-slate-300 p-2 text-slate-800 hover:bg-slate-100 xl:hidden"
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {menuOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-slate-200 bg-white px-4 pb-5 pt-3 xl:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-slate-100">
            {MAIN_NAVIGATION.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMenuOpen(false)}
                  className={`py-3 text-sm ${
                    isActive
                      ? "font-bold text-slate-950"
                      : "font-medium text-slate-700 hover:text-slate-950"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2 border-t border-slate-200 pt-4 sm:grid-cols-3">
            <a
              href={COMPANY_INFO.webstore.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900"
            >
              <ShoppingBag className="h-4 w-4 text-[#DC251D]" aria-hidden="true" />
              <span>Webstore</span>
            </a>
            <a
              href={primaryContact.phoneHref}
              onClick={() => {
                setMenuOpen(false);
                trackContactClick({
                  channel: "phone",
                  department: primaryContact.department,
                  location: "mobile_menu",
                });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-900 tabular-nums"
            >
              <Phone className="h-4 w-4 text-slate-600" aria-hidden="true" />
              <span>Call {primaryContact.phoneDisplay}</span>
            </a>
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                setMenuOpen(false);
                trackContactClick({
                  channel: "whatsapp",
                  department: primaryContact.department,
                  location: "mobile_menu",
                });
              }}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#DC251D] px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp Team</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
