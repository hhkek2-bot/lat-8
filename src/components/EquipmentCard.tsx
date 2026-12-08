import Link from "next/link";
import { buildWhatsAppHref, CONTACTS } from "@/data/company";
import type { ForkliftCategory } from "@/data/equipment";
import { MediaSlot } from "./MediaSlot";

interface EquipmentCardProps {
  unit: ForkliftCategory;
  location: string;
}

export function EquipmentCard({ unit }: EquipmentCardProps) {
  const contact = CONTACTS.forklift;
  const whatsappHref = buildWhatsAppHref(contact, unit.whatsappPreset);

  return (
    <article className="flex flex-col">
      <MediaSlot assetKey={unit.mediaKey} aspectClassName="aspect-[4/3]" />
      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-2xl font-bold text-slate-950">
            {unit.title}
          </h3>
          <span className="text-[15px] font-bold text-red-700 tabular-nums">
            {unit.specs.ratedCapacity.replace(" (nominal)", "")}
          </span>
        </div>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-slate-700">
          {unit.shortSummary}
        </p>
        <p className="mt-2.5 text-[13px] font-medium text-slate-600">
          {unit.specs.rentalArrangements}
        </p>
        <div className="mt-4 flex items-center gap-5 border-t border-slate-200 pt-3.5 text-[15px] font-semibold">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
          >
            Enquire {unit.tonnageLabel}
          </a>
          <Link
            href={`/forklift-rental#${unit.slug}`}
            className="text-slate-700 underline-offset-4 hover:text-slate-950 hover:underline"
          >
            Specifications
          </Link>
        </div>
      </div>
    </article>
  );
}
