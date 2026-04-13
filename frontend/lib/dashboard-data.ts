export type Employee = {
  id: string;
  name: string;
  department: string;
  role: string;
  status: "Active" | "On Leave" | "Remote";
  salary: number;
};

export const employees: Employee[] = [
  {
    id: "EMP-1042",
    name: "Maya Rao",
    department: "Engineering",
    role: "Frontend Engineer",
    status: "Active",
    salary: 98000,
  },
  {
    id: "EMP-1097",
    name: "Kabir Singh",
    department: "People Ops",
    role: "HR Manager",
    status: "Remote",
    salary: 87000,
  },
  {
    id: "EMP-1128",
    name: "Nina Patel",
    department: "Finance",
    role: "Payroll Analyst",
    status: "Active",
    salary: 76000,
  },
  {
    id: "EMP-1175",
    name: "Dev Iyer",
    department: "Sales",
    role: "Account Executive",
    status: "On Leave",
    salary: 83000,
  },
  {
    id: "EMP-1214",
    name: "Sara Khan",
    department: "Design",
    role: "Product Designer",
    status: "Active",
    salary: 91000,
  },
];

export const departments = [
  "All",
  "Engineering",
  "People Ops",
  "Finance",
  "Sales",
  "Design",
];

export const metrics = [
  {
    label: "Total employees",
    value: "128",
    helper: "12 added this quarter",
  },
  {
    label: "Active today",
    value: "94%",
    helper: "Across 8 departments",
  },
  {
    label: "Payroll status",
    value: "Ready",
    helper: "Next cycle in 6 days",
  },
  {
    label: "Open reviews",
    value: "17",
    helper: "Due before Friday",
    accent: true,
  },
];

export const teamDistribution = [
  { label: "Eng", department: "Engineering", count: 42, height: "78%" },
  { label: "Ops", department: "People Ops", count: 18, height: "56%" },
  { label: "Fin", department: "Finance", count: 14, height: "44%" },
  { label: "Sales", department: "Sales", count: 26, height: "62%" },
  { label: "Design", department: "Design", count: 16, height: "48%" },
];
