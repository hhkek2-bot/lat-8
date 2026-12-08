import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/data/services";

interface FaqSectionProps {
  heading?: string;
  intro?: string;
  items: FAQItem[];
}

export function FaqSection({
  heading = "Frequently Asked Questions",
  intro,
  items,
}: FaqSectionProps) {
  return (
    <section aria-labelledby="faq-heading" className="border-t border-slate-200 bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <h2 id="faq-heading" className="font-display text-3xl font-bold text-slate-950 sm:text-4xl">
          {heading}
        </h2>
        {intro && (
          <p className="mt-3 text-base leading-relaxed text-slate-700 sm:text-[17px]">
            {intro}
          </p>
        )}
        <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
          {items.map((item, idx) => (
            <details key={item.question} open={idx === 0} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4.5 text-left font-display text-lg font-bold text-slate-950 sm:text-xl [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-slate-600 transition-transform group-open:rotate-180"
                  aria-hidden="true"
                />
              </summary>
              <div className="pb-5 text-base leading-relaxed text-slate-800">
                {item.answer}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
