"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { User, Mail, Shield, LogOut } from "lucide-react";

type UserType = {
  name: string;
  email: string;
  role: string;
};

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState<UserType | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem("user");

    if (!savedUser) {
      router.push("/login");
      return;
    }

    setUser(JSON.parse(savedUser));
  }, [router]);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    router.push("/login");
  }

  if (!user) return null;

  return (
    <main className="min-h-screen px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-black">My Profile</h1>
        <p className="mt-4 text-slate-400">
          Manage your PuzzleLab Finance account.
        </p>

        <Card className="mt-10 border-blue-500/20 bg-black/40">
          <div className="grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl bg-white/5 p-6">
              <User className="text-blue-400" />
              <p className="mt-4 text-sm text-slate-400">Name</p>
              <p className="mt-1 text-xl font-bold">{user.name}</p>
            </div>

            <div className="rounded-2xl bg-white/5 p-6">
              <Mail className="text-emerald-400" />
              <p className="mt-4 text-sm text-slate-400">Email</p>
              <p className="mt-1 text-xl font-bold">{user.email}</p>
            </div>

            <div className="rounded-2xl bg-white/5 p-6">
              <Shield className="text-purple-400" />
              <p className="mt-4 text-sm text-slate-400">Role</p>
              <p className="mt-1 text-xl font-bold">{user.role}</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="/dashboard"
              className="rounded-xl bg-blue-600 px-5 py-3 font-bold hover:bg-blue-700"
            >
              Go to Dashboard
            </Link>

            <Link
              href="/puzzles/equity-premium/simulate"
              className="rounded-xl border border-blue-500/30 px-5 py-3 font-bold hover:bg-blue-600/20"
            >
              Open Simulator
            </Link>

            <button
              onClick={logout}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-bold hover:bg-red-700"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </Card>
      </div>
    </main>
  );
}
