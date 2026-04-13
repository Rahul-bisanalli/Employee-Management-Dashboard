import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p
      className={cn(
        "mb-1.5 text-xs font-extrabold uppercase tracking-normal text-brand-dark",
        className
      )}
      {...props}
    />
  );
}
