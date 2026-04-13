import { Brand } from "@/components/ui/Brand";
import { cn } from "@/lib/cn";

type DashboardSidebarProps = {
  isOpen: boolean;
  onClose: () => void;
};

const navItems = [
  { label: "Overview", href: "#overview" },
  { label: "Employees", href: "#employees" },
  { label: "Reports", href: "#reports" },
  { label: "Settings", href: "#settings" },
];

export function DashboardSidebar({ isOpen, onClose }: DashboardSidebarProps) {
  return (
    <>
      <button
        aria-label="Close sidebar"
        className={cn(
          "fixed inset-0 z-30 bg-ink/30 backdrop-blur-sm transition lg:hidden",
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={onClose}
        type="button"
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-[260px] flex-col gap-9 border-r border-line bg-white px-5 py-7 shadow-panel transition-transform duration-200 lg:sticky lg:top-0 lg:z-auto lg:h-screen lg:translate-x-0 lg:shadow-none",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <div className="flex items-center justify-between gap-3">
          <Brand compact />
          <button
            className="rounded-lg border border-line px-3 py-2 text-sm font-black text-muted lg:hidden"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>
      <nav className="grid gap-2">
        {navItems.map((item, index) => (
          <a
            className={cn(
              "rounded-lg px-3.5 py-3 font-extrabold text-muted transition hover:bg-brand-soft hover:text-brand-dark",
              index === 0 && "bg-brand-soft text-brand-dark"
            )}
            href={item.href}
            key={item.href}
            onClick={onClose}
          >
            {item.label}
          </a>
        ))}
      </nav>
      </aside>
    </>
  );
}
