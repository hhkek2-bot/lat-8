import type { ContactPerson } from "@/data/company";
import { WhatsAppButton } from "./ContactActions";

interface CtaBannerProps {
  heading: string;
  description: string;
  contact: ContactPerson;
  whatsappLabel: string;
  location: string;
}

export function CtaBanner({
  heading,
  description,
  contact,
  whatsappLabel,
  location,
}: CtaBannerProps) {
  return (
    <section className="border-t border-slate-200 bg-slate-950 py-14 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">
            {heading}
          </h2>
          <p className="mt-2.5 text-base leading-relaxed text-slate-300">
            {description}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <WhatsAppButton
            contact={contact}
            label={whatsappLabel}
            location={location}
            variant="primary"
          />
          <a
            href={contact.phoneHref}
            className="text-[15px] font-semibold text-slate-200 underline underline-offset-4 hover:text-white tabular-nums"
          >
            Call {contact.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
