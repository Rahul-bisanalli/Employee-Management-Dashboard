"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { AddEmployeeModal } from "@/components/dashboard/AddEmployeeModal";
import { DashboardSidebar } from "@/components/dashboard/DashboardSidebar";
import { EmployeeTable } from "@/components/dashboard/EmployeeTable";
import { HiringPanel } from "@/components/dashboard/HiringPanel";
import { MetricCard } from "@/components/dashboard/MetricCard";
import { ReportsPanel } from "@/components/dashboard/ReportsPanel";
import { SettingsPanel } from "@/components/dashboard/SettingsPanel";
import { TeamDistributionChart } from "@/components/dashboard/TeamDistributionChart";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FormField } from "@/components/ui/FormField";
import { LoadingScreen } from "@/components/ui/LoadingScreen";
import type { AuthUser } from "@/lib/api";
import {
  departments,
  employees as initialEmployees,
  metrics,
  type Employee,
} from "@/lib/dashboard-data";

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState<AuthUser | null>(null);
  const [employees, setEmployees] = useState<Employee[]>(initialEmployees);
  const [query, setQuery] = useState("");
  const [department, setDepartment] = useState("All");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isAddEmployeeOpen, setIsAddEmployeeOpen] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem("employee_dashboard_token");
    const storedUser = localStorage.getItem("employee_dashboard_user");

    if (!token || !storedUser) {
      router.replace("/");
      return;
    }

    setUser(JSON.parse(storedUser));
    setIsCheckingAuth(false);
  }, [router]);

  const filteredEmployees = useMemo(() => {
    return employees.filter((employee) => {
      const searchTerm = query.toLowerCase();
      const matchesSearch =
        employee.name.toLowerCase().includes(searchTerm) ||
        employee.role.toLowerCase().includes(searchTerm) ||
        employee.id.toLowerCase().includes(searchTerm);
      const matchesDepartment =
        department === "All" || employee.department === department;

      return matchesSearch && matchesDepartment;
    });
  }, [department, employees, query]);

  const logout = () => {
    localStorage.removeItem("employee_dashboard_token");
    localStorage.removeItem("employee_dashboard_user");
    router.replace("/");
  };

  const addEmployee = (employee: Employee) => {
    setEmployees((currentEmployees) => [employee, ...currentEmployees]);
  };

  if (isCheckingAuth) {
    return <LoadingScreen message="Opening dashboard..." />;
  }

  return (
    <main className="grid min-h-screen grid-cols-[260px_1fr] max-lg:grid-cols-1">
      <DashboardSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <section className="grid gap-6 p-7 max-sm:p-5">
        <header className="rounded-lg border border-line bg-white p-5 shadow-panel">
          <div className="flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-start">
            <div className="flex items-center gap-3">
              <button
                className="hidden rounded-lg border border-line px-3 py-2 text-sm font-black text-muted hover:bg-brand-soft max-lg:block"
                onClick={() => setIsSidebarOpen(true)}
                type="button"
              >
                Menu
              </button>
              <div>
                <Eyebrow>Operations</Eyebrow>
                <h1 className="text-[clamp(28px,4vw,44px)] font-bold leading-none">
                  Good to see you, {user?.name.split(" ")[0]}.
                </h1>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                onClick={() => setIsAddEmployeeOpen(true)}
                type="button"
                variant="ghost"
              >
                Add employee
              </Button>
              <Button onClick={logout} type="button" variant="ghost">
                Logout
              </Button>
            </div>
          </div>
        </header>

        <section
          className="grid grid-cols-4 gap-4 max-lg:grid-cols-2 max-sm:grid-cols-1"
          id="overview"
        >
          {metrics.map((metric) => (
            <MetricCard key={metric.label} {...metric} />
          ))}
        </section>

        <section className="grid grid-cols-[minmax(0,1.2fr)_minmax(300px,0.8fr)] gap-4 max-lg:grid-cols-1">
          <TeamDistributionChart />
          <HiringPanel />
        </section>

        <section
          className="grid gap-4 overflow-x-auto rounded-lg border border-line bg-white p-5 shadow-panel"
          id="employees"
        >
          <div className="flex items-center justify-between gap-4 max-sm:flex-col max-sm:items-start">
            <div>
              <Eyebrow>Directory</Eyebrow>
              <h2 className="text-2xl font-bold leading-tight">Employee records</h2>
            </div>
            <Button
              onClick={() => setIsAddEmployeeOpen(true)}
              size="sm"
              type="button"
            >
              Add employee
            </Button>
          </div>

          <div className="grid grid-cols-[minmax(220px,1fr)_220px] gap-3 max-sm:grid-cols-1">
            <FormField
              label="Search"
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search name, role, or ID"
              type="search"
              value={query}
            />
            <FormField
              as="select"
              label="Department"
              onChange={(event) => setDepartment(event.target.value)}
              value={department}
            >
              {departments.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </FormField>
          </div>

          <EmployeeTable employees={filteredEmployees} />
        </section>

        <ReportsPanel />
        <SettingsPanel />
      </section>

      <AddEmployeeModal
        isOpen={isAddEmployeeOpen}
        onAddEmployee={addEmployee}
        onClose={() => setIsAddEmployeeOpen(false)}
      />
    </main>
  );
}
