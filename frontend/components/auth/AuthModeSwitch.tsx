import { cn } from "@/lib/cn";

type AuthMode = "login" | "register";

type AuthModeSwitchProps = {
  mode: AuthMode;
  onChange: (mode: AuthMode) => void;
};

export function AuthModeSwitch({ mode, onChange }: AuthModeSwitchProps) {
  return (
    <div
      aria-label="Authentication mode"
      className="grid grid-cols-2 rounded-lg border border-line bg-[#edf2ef] p-1"
    >
      {(["login", "register"] as const).map((item) => (
        <button
          className={cn(
            "rounded-md px-3 py-3 font-extrabold capitalize text-muted transition",
            mode === item && "bg-white text-ink shadow-[0_6px_18px_rgba(23,32,28,0.08)]"
          )}
          key={item}
          onClick={() => onChange(item)}
          type="button"
        >
          {item}
        </button>
      ))}
    </div>
  );
}
