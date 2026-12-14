import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

export const metadata: Metadata = {
  title: `Page Not Found | ${COMPANY_INFO.displayName}`,
  robots: {
    index: false,
    follow: false,
  },
};

export default function NotFound() {
  return (
    <section className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-bold uppercase tracking-wider text-red-700">404</p>
        <h1 className="mt-2 font-display text-4xl font-bold text-slate-950 sm:text-5xl">
          Page Not Found
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
          The page you requested could not be found. Use the links below to view our heavy-duty
          forklift fleet, transport services, blog guides or contact details.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-6 text-[15px] font-semibold">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-sm bg-[#DC251D] px-5 py-3 text-white hover:bg-red-700"
          >
            <span>Back to Home</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link
            href="/forklift-rental/"
            className="text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
          >
            Forklift Rental
          </Link>
          <Link
            href="/contact-us/"
            className="text-slate-950 underline underline-offset-4 hover:text-red-700"
          >
            Contact Us
          </Link>
          <a
            href={COMPANY_INFO.webstore.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-950 underline underline-offset-4 hover:text-red-700"
          >
            Online Webstore
          </a>
        </div>
      </div>
    </section>
  );
}
