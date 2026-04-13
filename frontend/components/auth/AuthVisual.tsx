import Image from "next/image";

export function AuthVisual() {
  return (
    <section
      aria-label="Workspace snapshot"
      className="relative min-h-[420px] overflow-hidden lg:min-h-screen"
    >
      <Image
        alt="Team planning work in a modern office"
        className="object-cover"
        fill
        priority
        sizes="(max-width: 980px) 100vw, 58vw"
        src="https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&w=1200&q=80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/5 to-ink/65" />
      <div className="absolute inset-x-9 bottom-9 z-10 max-w-[520px] text-white">
        <p className="mb-2 font-extrabold">Today</p>
        <h2 className="text-[clamp(28px,4vw,44px)] font-bold leading-tight">
          128 employees tracked with cleaner operations.
        </h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {["Attendance 94%", "Payroll ready", "8 teams active"].map((item) => (
            <span
              className="rounded-lg border border-white/25 bg-white/20 px-3 py-2.5 font-extrabold backdrop-blur-md"
              key={item}
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
