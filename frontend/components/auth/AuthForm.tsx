"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { authApi } from "@/lib/api";
import { AuthModeSwitch } from "@/components/auth/AuthModeSwitch";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";

type AuthMode = "login" | "register";
type Role = "Admin" | "Employee";

export function AuthForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("Employee");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const submitAuth = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const response =
        mode === "login"
          ? await authApi.login({ email, password })
          : await authApi.register({ name, email, password, role });

      localStorage.setItem("employee_dashboard_token", response.token);
      localStorage.setItem("employee_dashboard_user", JSON.stringify(response.user));
      router.push("/dashboard");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to continue");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <AuthModeSwitch mode={mode} onChange={setMode} />

      <form className="grid gap-4" onSubmit={submitAuth}>
        {mode === "register" ? (
          <FormField
            autoComplete="name"
            label="Full name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Aarav Mehta"
            required
            type="text"
            value={name}
          />
        ) : null}

        <FormField
          autoComplete="email"
          label="Email address"
          onChange={(event) => setEmail(event.target.value)}
          placeholder="you@company.com"
          required
          type="email"
          value={email}
        />

        <FormField
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          label="Password"
          minLength={8}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="Minimum 8 characters"
          required
          type="password"
          value={password}
        />

        {mode === "register" ? (
          <FormField
            as="select"
            label="Role"
            onChange={(event) => setRole(event.target.value as Role)}
            value={role}
          >
            <option value="Employee">Employee</option>
            <option value="Admin">Admin</option>
          </FormField>
        ) : null}

        {error ? (
          <p className="rounded-lg border border-coral/25 bg-coral/10 px-3.5 py-3 text-sm font-bold text-[#9e382a]">
            {error}
          </p>
        ) : null}

        <Button disabled={isLoading} type="submit">
          {isLoading ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
        </Button>
      </form>
    </>
  );
}
