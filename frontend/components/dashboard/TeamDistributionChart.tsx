import { teamDistribution } from "@/lib/dashboard-data";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function TeamDistributionChart() {
  return (
    <article className="grid gap-6 rounded-lg border border-line bg-white p-5 shadow-panel">
      <div className="flex items-start justify-between gap-4">
        <div>
          <Eyebrow>Headcount</Eyebrow>
          <h2 className="text-2xl font-bold leading-tight">Team distribution</h2>
        </div>
        <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-black text-brand-dark">
          Live preview
        </span>
      </div>
      <div
        aria-label="Department chart"
        className="grid h-[240px] grid-cols-5 items-end gap-3 max-sm:h-[190px]"
      >
        {teamDistribution.map((item) => (
          <div
            className="group relative flex h-full items-end justify-center"
            key={item.label}
          >
            <div
              className="flex w-full min-w-11 items-end justify-center rounded-t-lg bg-gradient-to-b from-cyan to-brand px-1.5 py-2.5 text-xs font-black text-white shadow-sm transition duration-200 group-hover:-translate-y-1 group-hover:shadow-lg group-focus-within:-translate-y-1"
              style={{ height: item.height }}
              tabIndex={0}
            >
              {item.label}
            </div>
            <div className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 z-20 w-44 -translate-x-1/2 rounded-lg border border-line bg-white p-3 text-left opacity-0 shadow-panel transition duration-200 group-hover:opacity-100 group-focus-within:opacity-100">
              <p className="text-xs font-black uppercase text-brand-dark">
                {item.department}
              </p>
              <p className="mt-1 text-2xl font-black text-ink">{item.count}</p>
              <p className="text-xs font-bold text-muted">employees in this team</p>
            </div>
          </div>
        ))}
      </div>
    </article>
  );
}
