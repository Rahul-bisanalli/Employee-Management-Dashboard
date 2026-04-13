import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function HiringPanel() {
  return (
    <article className="grid min-h-80 grid-rows-[1fr_auto] overflow-hidden rounded-lg border border-line bg-white shadow-panel">
      <div className="relative min-h-[230px]">
        <Image
          alt="Professionals collaborating around a laptop"
          className="object-cover"
          fill
          sizes="(max-width: 980px) 100vw, 34vw"
          src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=900&q=80"
        />
      </div>
      <div className="p-5">
        <Eyebrow>Hiring</Eyebrow>
        <h2 className="text-2xl font-bold leading-tight">
          4 candidates ready for final review.
        </h2>
      </div>
    </article>
  );
}
