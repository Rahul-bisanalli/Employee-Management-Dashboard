type BrandProps = {
  compact?: boolean;
};

export function Brand({ compact = false }: BrandProps) {
  return (
    <div className={compact ? "flex items-start gap-3" : "flex items-center gap-3.5"}>
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-ink text-sm font-extrabold text-white">
        ED
      </div>
      {compact ? (
        <div>
          <strong className="block">Employee</strong>
          <span className="mt-0.5 block text-[13px] text-muted">Dashboard</span>
        </div>
      ) : null}
    </div>
  );
}
