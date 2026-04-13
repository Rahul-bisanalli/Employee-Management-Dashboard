const authBaseUrl = process.env.NEXT_PUBLIC_AUTH_API_URL || "http://localhost:4001";
const employeeBaseUrl =
  process.env.NEXT_PUBLIC_EMPLOYEE_API_URL || "http://localhost:4002";

type RequestOptions = RequestInit & {
  token?: string | null;
};

const request = async <T>(url: string, options: RequestOptions = {}): Promise<T> => {
  const headers = new Headers(options.headers);

  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  if (options.token) {
    headers.set("Authorization", `Bearer ${options.token}`);
  }

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    throw new Error(data?.message || "Something went wrong");
  }

  return data as T;
};

export type AuthUser = {
  id: string;
  name: string;
  email: string;
  role: "Admin" | "Employee";
};

export type AuthResponse = {
  user: AuthUser;
  token: string;
};

export const authApi = {
  login: (payload: { email: string; password: string }) =>
    request<AuthResponse>(`${authBaseUrl}/api/auth/login`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  register: (payload: {
    name: string;
    email: string;
    password: string;
    role: "Admin" | "Employee";
  }) =>
    request<AuthResponse>(`${authBaseUrl}/api/auth/register`, {
      method: "POST",
      body: JSON.stringify(payload),
    }),
  me: (token: string) =>
    request<{ user: AuthUser }>(`${authBaseUrl}/api/auth/me`, {
      token,
    }),
};

export const employeeApi = {
  list: (token: string) =>
    request(`${employeeBaseUrl}/api/employees`, {
      token,
    }),
};
