"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { registerUser } from "@/lib/api/auth";

export default function RegisterPage() {
  const router = useRouter();

  const [role, setRole] = useState<"user" | "admin">("user");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adminCode, setAdminCode] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    try {
      await registerUser(name, email, password, role, adminCode);
      alert(`${role === "admin" ? "Admin" : "User"} account created successfully`);
      router.push("/login");
    } catch (error: any) {
      alert(error.message || "Register failed");
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-16 text-white">
      <Card className="w-full max-w-md border-blue-500/20 bg-black/50">
        <h1 className="text-3xl font-black">Create Account</h1>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("user")}
            className={`rounded-xl px-4 py-3 font-bold ${
              role === "user" ? "bg-blue-600" : "bg-slate-800"
            }`}
          >
            User Signup
          </button>

          <button
            type="button"
            onClick={() => setRole("admin")}
            className={`rounded-xl px-4 py-3 font-bold ${
              role === "admin" ? "bg-purple-600" : "bg-slate-800"
            }`}
          >
            Admin Signup
          </button>
        </div>

        <form onSubmit={handleRegister} className="mt-8 grid gap-5">
          <input
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="rounded-xl border border-slate-700 bg-slate-950 px-4 py-3"
          />

          <input
            type="email"
            placeholder="Email address"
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

          {role === "admin" && (
            <input
              placeholder="Admin Code"
              value={adminCode}
              onChange={(e) => setAdminCode(e.target.value)}
              className="rounded-xl border border-purple-700 bg-slate-950 px-4 py-3"
            />
          )}

          <button className="rounded-xl bg-blue-600 px-5 py-3 font-bold hover:bg-blue-700">
            Create {role === "admin" ? "Admin" : "User"} Account
          </button>
        </form>

        <p className="mt-6 text-sm text-slate-400">
          Already have an account?{" "}
          <Link href="/login" className="text-blue-400">
            Log in
          </Link>
        </p>
      </Card>
    </main>
  );
}
