"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { LayoutDashboard } from "lucide-react";

export default function Navbar() {
  const [user, setUser] = useState<any>(null);

  function loadUser() {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    } else {
      setUser(null);
    }
  }

  useEffect(() => {
    loadUser();
    window.addEventListener("storage", loadUser);
    window.addEventListener("focus", loadUser);

    return () => {
      window.removeEventListener("storage", loadUser);
      window.removeEventListener("focus", loadUser);
    };
  }, []);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
    window.location.href = "/login";
  }

  const links = [
    { name: "Home", href: "/" },
    { name: "Puzzles", href: "/puzzles" },
    { name: "Simulator", href: "/puzzles/equity-premium/simulate" },
    { name: "Data Hub", href: "/data" },
    { name: "Community", href: "/community" },
    { name: "About", href: "/about" },
    { name: "Leaderboard", href: "/leaderboard" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "Profile", href: "/profile" },
    { name: "Admin", href: "/admin" },
  ];

  return (
    <nav className="sticky top-0 z-50 border-b border-blue-500/10 bg-black/40 px-6 py-4 text-white backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link href="/" className="text-xl font-black tracking-tight">
          <span className="text-blue-400">PuzzleLab</span> Finance
        </Link>

        <div className="hidden gap-7 md:flex">
          {links.map((link) => (
            <Link key={link.name} href={link.href} className="flex items-center gap-1 text-sm text-slate-300 hover:text-blue-400">
              {link.name === "Dashboard" && <LayoutDashboard size={16} />}
              {link.name}
            </Link>
          ))}
        </div>

        {user ? (
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-300">Hi, {user.name}</span>
            <button onClick={logout} className="rounded-xl bg-red-600 px-5 py-2 text-sm font-semibold hover:bg-red-700">
              Logout
            </button>
          </div>
        ) : (
          <div className="flex gap-3">
            <Link href="/login" className="rounded-xl border border-blue-500/30 px-5 py-2 text-sm font-semibold hover:bg-blue-600/20">
              Log in
            </Link>
            <Link href="/register" className="rounded-xl bg-blue-600 px-5 py-2 text-sm font-semibold hover:bg-blue-700">
              Sign up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
