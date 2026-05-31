"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { loginUser } from "@/lib/api/auth";

export default function LoginPage() {
  const router = useRouter();

  const [role, setRole] = useState<"user" | "admin">("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();

    try {
      const data = await loginUser(email, password, role);

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      alert(`${role === "admin" ? "Admin" : "User"} login successful`);

      router.push(role === "admin" ? "/admin" : "/dashboard");
    } catch (error: any) {
      alert(error.message || "Login failed");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16 text-white">
      <Card className="w-full max-w-md border-blue-500/20 bg-black/50">
        <h1 className="text-3xl font-black">Login</h1>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("user")}
            className={`rounded-xl px-4 py-3 font-bold ${
              role === "user" ? "bg-blue-600" : "bg-slate-800"
            }`}
          >
            User Login
          </button>

          <button
            type="button"
            onClick={() => setRole("admin")}
            className={`rounded-xl px-4 py-3 font-bold ${
              role === "admin" ? "bg-purple-600" : "bg-slate-800"
            }`}
          >
            Admin Login
          </button>
        </div>

        <form onSubmit={handleLogin} className="mt-8 grid gap-5">
          <input
            type="email"
            placeholder={`${role === "admin" ? "Admin" : "User"} email address`}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3"
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3"
          />

          <button className="rounded-xl bg-blue-600 px-5 py-3 font-bold hover:bg-blue-700">
            Login as {role === "admin" ? "Admin" : "User"}
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-400">
          No account?{" "}
          <Link href="/register" className="text-blue-400">
            Create account
          </Link>
        </p>
      </Card>
    </main>
  );
}
