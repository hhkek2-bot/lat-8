"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

function getLocaleTargets(pathname: string) {
  const isMs = pathname === "/ms" || pathname.startsWith("/ms/");
  const isZh = pathname === "/zh" || pathname.startsWith("/zh/");
  const cleanBase = pathname.replace(/^\/(ms|zh)(?=\/|$)/, "") || "/";

  let suffix = "";
  if (cleanBase.startsWith("/forklift-rental")) suffix = "forklift-rental/";
  else if (cleanBase.startsWith("/transportation")) suffix = "transportation/";

  return {
    activeLang: isMs ? "ms" : isZh ? "zh" : "en",
    enHref: `/${suffix}`,
    msHref: `/ms/${suffix}`,
    zhHref: `/zh/${suffix}`,
  } as const;
}

export function FooterLanguageSwitcher() {
  const pathname = usePathname() || "/";
  const locale = getLocaleTargets(pathname);

  return (
    <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300">
      <span className="text-slate-400">Language:</span>
      <Link
        href={locale.enHref}
        className={
          locale.activeLang === "en"
            ? "font-semibold text-white underline decoration-[#DC251D] decoration-2 underline-offset-4"
            : "hover:text-white"
        }
      >
        English
      </Link>
      <span aria-hidden="true" className="text-slate-600">
        &middot;
      </span>
      <Link
        href={locale.msHref}
        className={
          locale.activeLang === "ms"
            ? "font-semibold text-white underline decoration-[#DC251D] decoration-2 underline-offset-4"
            : "hover:text-white"
        }
      >
        Bahasa Malaysia
      </Link>
      <span aria-hidden="true" className="text-slate-600">
        &middot;
      </span>
      <Link
        href={locale.zhHref}
        className={
          locale.activeLang === "zh"
            ? "font-semibold text-white underline decoration-[#DC251D] decoration-2 underline-offset-4"
            : "hover:text-white"
        }
      >
        中文
      </Link>
    </div>
  );
}
