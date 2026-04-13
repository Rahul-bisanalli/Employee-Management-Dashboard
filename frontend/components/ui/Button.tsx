import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "ghost";
type ButtonSize = "md" | "sm";

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "border-brand bg-brand text-white hover:border-brand-dark hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-70",
  ghost: "border-line bg-white text-ink hover:bg-brand-soft",
};

const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-[46px] px-4",
  sm: "min-h-10 px-4",
};

export function Button({
  className,
  size = "md",
  variant = "primary",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "rounded-lg border font-black transition-colors",
        variantClasses[variant],
        sizeClasses[size],
        className
      )}
      {...props}
    />
  );
}
