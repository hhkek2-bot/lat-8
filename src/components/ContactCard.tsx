import type { ContactPerson } from "@/data/company";
import { EmailLink, PhoneLink, WhatsAppButton } from "./ContactActions";

interface ContactCardProps {
  contact: ContactPerson;
  location: string;
}

export function ContactCard({ contact, location }: ContactCardProps) {
  return (
    <article className="flex flex-col justify-between border-t-2 border-slate-900 pt-5">
      <div>
        <h3 className="font-display text-xl font-bold text-slate-950">
          {contact.department}
        </h3>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
          {contact.description}
        </p>

        <div className="mt-4 space-y-1 text-[15px]">
          <p className="font-bold text-slate-950">
            {contact.contactPerson}
          </p>
          <p className="text-[13px] font-medium text-slate-600">
            {contact.role}
          </p>
        </div>

        <div className="mt-4 space-y-2">
          <PhoneLink contact={contact} location={location} variant="inline" />
          {contact.secondaryPhoneDisplay && contact.secondaryPhoneHref && (
            <p className="text-xs font-medium text-slate-600 tabular-nums">
              Office:{" "}
              <a
                href={contact.secondaryPhoneHref}
                className="underline underline-offset-4 hover:text-red-700"
              >
                {contact.secondaryPhoneDisplay}
              </a>
            </p>
          )}
          <div>
            <EmailLink contact={contact} location={location} />
          </div>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-3 pt-2">
        <WhatsAppButton
          contact={contact}
          label="WhatsApp"
          location={location}
          variant="dark"
          className="px-3.5 py-2"
        />
        <PhoneLink
          contact={contact}
          location={location}
          label="Call"
          variant="button"
          className="px-3.5 py-2"
        />
      </div>
    </article>
  );
}
