import { Eyebrow } from "@/components/ui/Eyebrow";

const reports = [
  { label: "Attendance report", detail: "Ready for export" },
  { label: "Payroll summary", detail: "Updated this morning" },
  { label: "Review tracker", detail: "17 open items" },
];

export function ReportsPanel() {
  return (
    <section
      className="rounded-lg border border-line bg-white p-5 shadow-panel"
      id="reports"
    >
      <Eyebrow>Reports</Eyebrow>
      <div className="flex items-start justify-between gap-4 max-sm:flex-col">
        <h2 className="text-2xl font-bold leading-tight">Reports ready for review</h2>
        <span className="rounded-full bg-brand-soft px-3 py-1 text-xs font-black text-brand-dark">
          3 available
        </span>
      </div>
      <div className="mt-5 grid grid-cols-3 gap-3 max-lg:grid-cols-1">
        {reports.map((report) => (
          <article
            className="rounded-lg border border-line bg-canvas p-4"
            key={report.label}
          >
            <h3 className="font-black">{report.label}</h3>
            <p className="mt-1 text-sm font-bold text-muted">{report.detail}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
