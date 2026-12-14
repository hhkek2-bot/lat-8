import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CoreService } from "@/data/services";
import { MediaSlot } from "./MediaSlot";

interface ServiceCardProps {
  service: CoreService;
  location: string;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="flex flex-col">
      <MediaSlot assetKey={service.mediaKey} aspectClassName="aspect-[4/3]" />
      <div className="mt-5 flex flex-1 flex-col">
        <h3 className="font-display text-2xl font-bold text-slate-950">
          {service.title}
        </h3>
        <p className="mt-2 flex-1 text-base leading-relaxed text-slate-700">
          {service.shortDescription}
        </p>
        <div className="mt-5 border-t border-slate-200 pt-3.5 text-[15px] font-semibold">
          <Link
            href={service.href}
            className="inline-flex items-center gap-1.5 text-slate-950 underline decoration-[#DC251D] underline-offset-4 hover:text-red-700"
          >
            <span>View {service.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
