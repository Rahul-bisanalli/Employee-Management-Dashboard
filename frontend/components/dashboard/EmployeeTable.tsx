import type { Employee } from "@/lib/dashboard-data";

type EmployeeTableProps = {
  employees: Employee[];
};

export function EmployeeTable({ employees }: EmployeeTableProps) {
  if (!employees.length) {
    return (
      <div className="rounded-lg border border-line bg-white p-7 text-center shadow-panel">
        <h3 className="text-xl font-bold">No employees found</h3>
        <p className="mt-2 text-muted">Try a different search term or department filter.</p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <div className="grid min-w-[760px] grid-cols-[minmax(220px,1.5fr)_minmax(140px,1fr)_minmax(120px,0.7fr)_minmax(120px,0.7fr)] gap-4 bg-[#eef4f1] px-4 py-3.5 text-xs font-black uppercase text-muted">
        <span>Employee</span>
        <span>Department</span>
        <span>Status</span>
        <span>Salary</span>
      </div>
      {employees.map((employee) => (
        <div
          className="grid min-w-[760px] grid-cols-[minmax(220px,1.5fr)_minmax(140px,1fr)_minmax(120px,0.7fr)_minmax(120px,0.7fr)] items-center gap-4 border-t border-line px-4 py-3.5"
          key={employee.id}
        >
          <span>
            <strong>{employee.name}</strong>
            <small className="mt-1 block text-muted">
              {employee.id} - {employee.role}
            </small>
          </span>
          <span>{employee.department}</span>
          <span>
            <mark className="rounded-full bg-brand/10 px-2.5 py-1.5 font-black text-brand-dark">
              {employee.status}
            </mark>
          </span>
          <span>${employee.salary.toLocaleString()}</span>
        </div>
      ))}
    </div>
  );
}
