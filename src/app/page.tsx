"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, BarChart3, Brain, Database, LineChart, Shield, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Home() {
  const features = [
    { title: "Asset Pricing Puzzles", icon: <Brain />, value: "04+" },
    { title: "Simulation Models", icon: <BarChart3 />, value: "10K" },
    { title: "Research Datasets", icon: <Database />, value: "05+" },
    { title: "Community Tests", icon: <Users />, value: "Live" },
  ];

  return (
    <main className="min-h-screen overflow-hidden text-white">
      <section className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-2">
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.35em] text-blue-400">
            AI Powered Finance Research Lab
          </p>

          <h1 className="text-5xl font-black leading-tight md:text-7xl">
            Explore the Future of
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-300 to-emerald-400 bg-clip-text text-transparent">
              Asset Pricing
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            PuzzleLab Finance helps students, researchers, and quants understand classic
            finance puzzles through simulations, visual dashboards, and interactive learning.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/puzzles/equity-premium/simulate"
              className="group rounded-2xl bg-blue-600 px-7 py-4 font-bold shadow-lg shadow-blue-600/30 transition hover:bg-blue-700"
            >
              Launch Simulator
              <ArrowRight className="ml-2 inline h-5 w-5 transition group-hover:translate-x-1" />
            </Link>

            <Link
              href="/puzzles"
              className="rounded-2xl border border-blue-500/30 bg-white/5 px-7 py-4 font-bold backdrop-blur transition hover:bg-white/10"
            >
              Explore Puzzles
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="absolute -inset-8 rounded-full bg-blue-500/20 blur-3xl" />

          <Card className="relative border-blue-500/30 bg-black/40">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-400">Equity Premium Model</p>
                <h2 className="mt-2 text-3xl font-black">4.8%</h2>
              </div>
              <LineChart className="h-10 w-10 text-blue-400" />
            </div>

            <div className="mt-8 h-40 rounded-2xl border border-blue-500/20 bg-gradient-to-tr from-blue-600/20 to-emerald-400/10 p-4">
              <div className="h-full rounded-xl border border-white/10 bg-black/30">
                <div className="h-full w-full bg-[linear-gradient(135deg,transparent_20%,rgba(59,130,246,0.35)_50%,transparent_80%)]" />
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-xs text-slate-400">Risk Aversion</p>
                <p className="mt-1 font-bold">4.0</p>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-xs text-slate-400">Disaster Prob.</p>
                <p className="mt-1 font-bold">3.5%</p>
              </div>
              <div className="rounded-xl bg-white/5 p-4">
                <p className="text-xs text-slate-400">Historical</p>
                <p className="mt-1 font-bold">6.2%</p>
              </div>
            </div>
          </Card>

          <motion.div
            animate={{ y: [0, -14, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute -left-8 top-10 rounded-2xl border border-cyan-400/30 bg-black/50 p-4 backdrop-blur"
          >
            <Shield className="h-6 w-6 text-cyan-300" />
            <p className="mt-2 text-sm font-bold">Educational Only</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 14, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute -bottom-8 right-8 rounded-2xl border border-emerald-400/30 bg-black/50 p-4 backdrop-blur"
          >
            <Database className="h-6 w-6 text-emerald-300" />
            <p className="mt-2 text-sm font-bold">Data Driven</p>
          </motion.div>
        </motion.div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-24 md:grid-cols-4">
        {features.map((item, index) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            viewport={{ once: true }}
          >
            <Card className="border-blue-500/20 bg-black/40 transition hover:-translate-y-2 hover:border-blue-400/60">
              <div className="text-blue-400">{item.icon}</div>
              <p className="mt-5 text-3xl font-black">{item.value}</p>
              <p className="mt-2 text-sm text-slate-400">{item.title}</p>
            </Card>
          </motion.div>
        ))}
      </section>
    </main>
  );
}
