import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ForkliftCategory } from "@/data/equipment";
import { MediaSlot } from "./MediaSlot";

interface EquipmentCardProps {
  unit: ForkliftCategory;
  location: string;
}

export function EquipmentCard({ unit }: EquipmentCardProps) {
  return (
    <article className="flex flex-col">
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <span className="text-xs font-bold uppercase tracking-wider text-red-700">
          {unit.tonnageAbove}
        </span>
        <span className="text-sm font-bold text-slate-900 tabular-nums">
          {unit.specs.ratedCapacity.replace(" (nominal)", "")}
        </span>
      </div>
      <MediaSlot assetKey={unit.mediaKey} aspectClassName="aspect-[4/3]" />
      <div className="mt-4 flex flex-1 flex-col">
        <h3 className="font-display text-2xl font-bold text-slate-950">
          {unit.title}
        </h3>
        <p className="mt-2 flex-1 text-[15px] leading-relaxed text-slate-700">
          {unit.homeSummary}
        </p>
        <div className="mt-4 border-t border-slate-200 pt-3.5 text-[15px] font-semibold">
          <Link
            href={`/forklift-rental/#${unit.slug}`}
            className="inline-flex items-center gap-1.5 text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
          >
            <span>View {unit.tonnageLabel} Specs</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
