import { AuthForm } from "@/components/auth/AuthForm";
import { AuthVisual } from "@/components/auth/AuthVisual";
import { Brand } from "@/components/ui/Brand";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function AuthPage() {
  return (
    <main className="grid min-h-screen grid-cols-[minmax(360px,0.82fr)_minmax(420px,1.18fr)] max-lg:grid-cols-1">
      <section className="grid content-center gap-7 bg-white px-[clamp(24px,6vw,72px)] py-12 max-sm:px-5">
        <div className="flex items-center gap-3.5">
          <Brand />
          <div>
            <Eyebrow>Employee Dashboard</Eyebrow>
            <h1 className="max-w-[620px] text-[clamp(32px,5vw,52px)] font-bold leading-none">
              Welcome back to your workspace.
            </h1>
          </div>
        </div>

        <AuthForm />
      </section>

      <AuthVisual />
    </main>
  );
}
