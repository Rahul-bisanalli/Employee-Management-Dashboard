import { Eyebrow } from "@/components/ui/Eyebrow";

export function SettingsPanel() {
  return (
    <section
      className="rounded-lg border border-line bg-white p-5 shadow-panel"
      id="settings"
    >
      <Eyebrow>Settings</Eyebrow>
      <div className="grid gap-4 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 className="text-2xl font-bold leading-tight">Workspace preferences</h2>
          <p className="mt-2 max-w-2xl text-sm font-bold text-muted">
            Notifications, exports, and role access are prepared for backend wiring.
          </p>
        </div>
        <div className="grid gap-2 rounded-lg border border-line bg-canvas p-4 text-sm font-bold text-muted">
          <span>Email summaries: On</span>
          <span>CSV exports: Enabled</span>
          <span>Role access: Admin first</span>
        </div>
      </div>
    </section>
  );
}
