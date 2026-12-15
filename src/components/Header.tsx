"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, ShoppingBag, X } from "lucide-react";
import { COMPANY_INFO, MAIN_NAVIGATION } from "@/data/company";
import { localizedContent } from "@/data/translations";

export function Header() {
  const pathname = usePathname() || "/";
  const [menuOpen, setMenuOpen] = useState(false);

  const isMs = pathname === "/ms" || pathname.startsWith("/ms/");
  const isZh = pathname === "/zh" || pathname.startsWith("/zh/");

  const navItems = isMs
    ? localizedContent.ms.nav
    : isZh
      ? localizedContent.zh.nav
      : MAIN_NAVIGATION;

  const brandHref = isMs ? "/ms/" : isZh ? "/zh/" : "/";

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          href={brandHref}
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

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-0.5 xl:flex xl:gap-1"
        >
          {navItems.map((item) => {
            const cleanItem = item.href.replace(/\/$/, "");
            const isHomeItem = item.href === "/" || item.href === "/ms/" || item.href === "/zh/";
            const isActive = isHomeItem
              ? pathname === item.href || pathname === cleanItem
              : pathname.startsWith(cleanItem);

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

        <div className="hidden shrink-0 items-center xl:flex">
          <a
            href={COMPANY_INFO.webstore.url}
            target="_blank"
            rel="noopener noreferrer"
            data-ga-location="header_webstore"
            className="inline-flex items-center gap-2 whitespace-nowrap rounded-sm border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-950 transition-colors hover:border-slate-900 hover:bg-slate-50 xl:text-[15px]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0 text-[#DC251D]" aria-hidden="true" />
            <span>Webstore</span>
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
            {navItems.map((item) => {
              const cleanItem = item.href.replace(/\/$/, "");
              const isHomeItem = item.href === "/" || item.href === "/ms/" || item.href === "/zh/";
              const isActive = isHomeItem
                ? pathname === item.href || pathname === cleanItem
                : pathname.startsWith(cleanItem);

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

          <div className="mt-4 border-t border-slate-200 pt-4">
            <a
              href={COMPANY_INFO.webstore.url}
              target="_blank"
              rel="noopener noreferrer"
              data-ga-location="mobile_header_webstore"
              onClick={() => setMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-sm border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-950 hover:border-slate-900"
            >
              <ShoppingBag className="h-4 w-4 text-[#DC251D]" aria-hidden="true" />
              <span>Visit Webstore</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
