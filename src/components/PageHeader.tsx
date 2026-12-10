import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { ContactPerson } from "@/data/company";
import { WhatsAppButton } from "./ContactActions";

interface PageHeaderProps {
  title: string;
  description: string;
  breadcrumbs: Array<{ label: string; href?: string }>;
  contact?: ContactPerson;
  whatsappLabel?: string;
  location: string;
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  contact,
  whatsappLabel,
  location,
}: PageHeaderProps) {
  return (
    <section className="border-b border-slate-800 bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <nav aria-label="Breadcrumb" className="mb-5">
          <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-slate-300">
            {breadcrumbs.map((crumb, idx) => (
              <li key={crumb.label} className="inline-flex items-center gap-1.5">
                {idx > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
                )}
                {crumb.href ? (
                  <Link href={crumb.href} className="hover:text-red-400">
                    {crumb.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-red-400">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        <h1 className="max-w-3xl font-display text-4xl font-bold tracking-tight text-white sm:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
          {description}
        </p>

        {contact && (
          <div className="mt-7 flex flex-wrap items-center gap-5">
            <WhatsAppButton
              contact={contact}
              label={whatsappLabel ?? `Enquire on WhatsApp`}
              location={location}
              variant="primary"
            />
            <a
              href={contact.phoneHref}
              className="text-[15px] font-semibold text-slate-200 underline underline-offset-4 hover:text-white tabular-nums"
            >
              Or call {contact.phoneDisplay}
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
