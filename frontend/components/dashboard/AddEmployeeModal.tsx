"use client";

import { FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { FormField } from "@/components/ui/FormField";
import { departments, type Employee } from "@/lib/dashboard-data";

type AddEmployeeModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onAddEmployee: (employee: Employee) => void;
};

type EmployeeStatus = Employee["status"];

export function AddEmployeeModal({
  isOpen,
  onAddEmployee,
  onClose,
}: AddEmployeeModalProps) {
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("Engineering");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState<EmployeeStatus>("Active");
  const [salary, setSalary] = useState("");

  if (!isOpen) {
    return null;
  }

  const submitEmployee = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    onAddEmployee({
      id: `EMP-${Math.floor(1000 + Math.random() * 9000)}`,
      name,
      department,
      role,
      status,
      salary: Number(salary),
    });

    setName("");
    setDepartment("Engineering");
    setRole("");
    setStatus("Active");
    setSalary("");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 grid place-items-center bg-ink/40 p-5 backdrop-blur-sm">
      <section className="w-full max-w-xl rounded-lg border border-line bg-white p-6 shadow-panel">
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="mb-1 text-xs font-black uppercase text-brand-dark">
              Directory
            </p>
            <h2 className="text-2xl font-bold">Add employee</h2>
          </div>
          <button
            className="rounded-lg border border-line px-3 py-2 text-sm font-black text-muted hover:bg-brand-soft"
            onClick={onClose}
            type="button"
          >
            Close
          </button>
        </div>

        <form className="grid gap-4" onSubmit={submitEmployee}>
          <FormField
            label="Full name"
            onChange={(event) => setName(event.target.value)}
            placeholder="Employee name"
            required
            value={name}
          />
          <div className="grid grid-cols-2 gap-4 max-sm:grid-cols-1">
            <FormField
              as="select"
              label="Department"
              onChange={(event) => setDepartment(event.target.value)}
              value={department}
            >
              {departments
                .filter((item) => item !== "All")
                .map((item) => (
                  <option key={item}>{item}</option>
                ))}
            </FormField>
            <FormField
              as="select"
              label="Status"
              onChange={(event) => setStatus(event.target.value as EmployeeStatus)}
              value={status}
            >
              <option>Active</option>
              <option>Remote</option>
              <option>On Leave</option>
            </FormField>
          </div>
          <FormField
            label="Role"
            onChange={(event) => setRole(event.target.value)}
            placeholder="Product Manager"
            required
            value={role}
          />
          <FormField
            label="Salary"
            min={0}
            onChange={(event) => setSalary(event.target.value)}
            placeholder="90000"
            required
            type="number"
            value={salary}
          />

          <div className="mt-2 flex justify-end gap-3">
            <Button onClick={onClose} type="button" variant="ghost">
              Cancel
            </Button>
            <Button type="submit">Save employee</Button>
          </div>
        </form>
      </section>
    </div>
  );
}
