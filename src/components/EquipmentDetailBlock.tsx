import { CONTACTS } from "@/data/company";
import type { ForkliftCategory } from "@/data/equipment";
import { MediaSlot } from "./MediaSlot";
import { PhoneLink } from "./ContactActions";

interface EquipmentDetailBlockProps {
  unit: ForkliftCategory;
}

export function EquipmentDetailBlock({ unit }: EquipmentDetailBlockProps) {
  const contact = CONTACTS.forklift;

  const specRows: Array<{ label: string; value: string }> = [
    { label: "Brand", value: unit.specs.brand },
    { label: "Model", value: unit.specs.model },
    { label: "Rated Lifting Capacity", value: unit.specs.ratedCapacity },
    { label: "Load Centre", value: unit.specs.loadCentre },
    { label: "Maximum Lifting Height", value: unit.specs.maxLiftHeight },
    { label: "Mast Type", value: unit.specs.mastType },
    { label: "Fuel Type", value: unit.specs.fuelType },
    { label: "Fork Dimensions", value: unit.specs.forkDimensions },
    { label: "Equipment Dimensions", value: unit.specs.equipmentDimensions },
    { label: "Rental Arrangements", value: unit.specs.rentalArrangements },
  ];

  return (
    <section
      id={unit.slug}
      aria-labelledby={`heading-${unit.slug}`}
      className="scroll-mt-24 border-t border-slate-200 pt-12 first:border-t-0 first:pt-0"
    >
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <MediaSlot assetKey={unit.mediaKey} aspectClassName="aspect-[4/3]" />
          <div className="mt-6">
            <h3 className="font-display text-lg font-bold text-slate-950">
              Suitable Applications
            </h3>
            <ul className="mt-3 space-y-2 text-[15px] leading-relaxed text-slate-800">
              {unit.suitableApplications.map((app) => (
                <li key={app}>&mdash; {app}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-slate-200 pb-4">
            <p className="text-xs font-bold uppercase tracking-wider text-red-700">
              {unit.tonnageAbove}
            </p>
            <h2
              id={`heading-${unit.slug}`}
              className="mt-1 font-display text-3xl font-bold text-slate-950 sm:text-4xl"
            >
              {unit.title}
            </h2>
            <span className="text-base font-bold text-red-700 tabular-nums">
              {unit.specs.ratedCapacity}
            </span>
          </div>

          <p className="mt-4 text-base leading-relaxed text-slate-800">
            {unit.shortSummary}
          </p>

          <table className="mt-6 w-full border-collapse text-left text-[15px]">
            <caption className="sr-only">
              {unit.title} specifications and rental terms
            </caption>
            <tbody className="divide-y divide-slate-200 border-y border-slate-200">
              {specRows.map((row) => (
                <tr key={row.label}>
                  <th
                    scope="row"
                    className="w-2/5 py-3 pr-4 font-medium text-slate-600"
                  >
                    {row.label}
                  </th>
                  <td className="py-3 font-semibold text-slate-950 tabular-nums">
                    {row.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <p className="mt-4 text-sm leading-relaxed text-slate-700">
            <strong className="text-slate-950">Sizing Note:</strong> {unit.notes}
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-6 border-t border-slate-200 pt-4 text-[15px] font-semibold">
            <a
              href={`https://wa.me/${contact.whatsappNumber}?text=${encodeURIComponent(unit.whatsappPreset)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
            >
              Enquire About {unit.title} on WhatsApp
            </a>
            <PhoneLink
              contact={contact}
              location={`forklift_detail_${unit.slug}`}
              label={`Call ${contact.phoneDisplay}`}
              variant="inline"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
