import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildWhatsAppHref, CONTACTS } from "@/data/company";
import type { CoreService } from "@/data/services";
import { MediaSlot } from "./MediaSlot";

interface ServiceCardProps {
  service: CoreService;
  location: string;
}

export function ServiceCard({ service }: ServiceCardProps) {
  const contact = CONTACTS[service.contactKey];
  const whatsappHref = buildWhatsAppHref(contact);

  return (
    <article className="flex flex-col">
      <MediaSlot assetKey={service.mediaKey} aspectClassName="aspect-[4/3]" />
      <div className="mt-5 flex flex-1 flex-col">
        <h3 className="font-display text-2xl font-bold text-slate-950">
          {service.title}
        </h3>
        <p className="mt-2.5 text-base leading-relaxed text-slate-700">
          {service.shortDescription}
        </p>
        <ul className="mt-4 space-y-2 text-[15px] text-slate-800">
          {service.highlights.map((item) => (
            <li key={item}>
              &mdash; {item}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-4 text-[15px] font-semibold">
          <Link
            href={service.href}
            className="inline-flex items-center gap-1.5 text-slate-950 underline-offset-4 hover:text-red-700 hover:underline"
          >
            <span>Explore {service.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-800 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
          >
            WhatsApp Desk
          </a>
        </div>
      </div>
    </article>
  );
}
