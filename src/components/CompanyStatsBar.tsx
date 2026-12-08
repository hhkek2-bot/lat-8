import { COMPANY_STATS } from "@/data/company";

export function CompanyStatsBar() {
  return (
    <section aria-label="Company fleet and operational overview" className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-slate-200">
          {COMPANY_STATS.map((stat, idx) => (
            <div
              key={`${stat.value}-${stat.label}`}
              className={idx === 0 ? "lg:pr-8" : idx === COMPANY_STATS.length - 1 ? "lg:pl-8" : "lg:px-8"}
            >
              <p className="font-display text-4xl font-bold tracking-tight text-slate-950 tabular-nums sm:text-[2.625rem]">
                {stat.value}
              </p>
              <p className="mt-1.5 text-base font-bold text-slate-950">
                {stat.label}
              </p>
              <p className="mt-1 text-[15px] leading-relaxed text-slate-700">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
