import type { ContactPerson } from "@/data/company";
import { PhoneLink, WhatsAppButton } from "./ContactActions";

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
        <div className="flex flex-wrap gap-3">
          <WhatsAppButton
            contact={contact}
            label={whatsappLabel}
            location={location}
            variant="primary"
          />
          <PhoneLink
            contact={contact}
            location={location}
            label={`Call ${contact.phoneDisplay}`}
            variant="button"
          />
        </div>
      </div>
    </section>
  );
}
