import { apiRequest } from "./client";

export function registerUser(
  name: string,
  email: string,
  password: string,
  role: "user" | "admin",
  adminCode?: string
) {
  return apiRequest("/api/auth/register", {
    method: "POST",
    body: JSON.stringify({ name, email, password, role, adminCode }),
  });
}

export function loginUser(
  email: string,
  password: string,
  role: "user" | "admin"
) {
  return apiRequest("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email, password, role }),
  });
}
