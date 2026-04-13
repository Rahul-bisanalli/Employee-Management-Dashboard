import { cn } from "@/lib/cn";

type MetricCardProps = {
  label: string;
  value: string;
  helper: string;
  accent?: boolean;
};

export function MetricCard({ accent, helper, label, value }: MetricCardProps) {
  return (
    <article
      className={cn(
        "grid min-h-[156px] gap-2 rounded-lg border border-line bg-white p-5 shadow-panel",
        accent && "border-cyan/30"
      )}
    >
      <span className="text-sm font-bold text-muted">{label}</span>
      <strong className="text-[32px] leading-none">{value}</strong>
      <p className="text-sm font-bold text-muted">{helper}</p>
    </article>
  );
}
