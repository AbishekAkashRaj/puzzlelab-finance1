"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  BarChart,
  Bar,
} from "recharts";
import { Card } from "@/components/ui/card";
import AIAssistant from "@/components/AIAssistant";

export default function SimulatorPage() {
  const [simulationName, setSimulationName] = useState("Equity Premium Simulation");
  const [riskAversion, setRiskAversion] = useState(2);
  const [disasterProbability, setDisasterProbability] = useState(1.5);
  const [disasterSize, setDisasterSize] = useState(25);
  const [result, setResult] = useState<number | null>(null);

  const premium =
    riskAversion * 0.7 + disasterProbability * 0.6 + disasterSize * 0.04;

  const chartData = [
    { year: "1920", historical: 5.8, simulated: result ?? 3.2 },
    { year: "1940", historical: 6.5, simulated: result ? result - 0.5 : 2.8 },
    { year: "1960", historical: 6.1, simulated: result ? result + 0.2 : 3.5 },
    { year: "1980", historical: 6.7, simulated: result ? result - 0.1 : 3.2 },
    { year: "2000", historical: 5.9, simulated: result ? result + 0.4 : 3.7 },
    { year: "2020", historical: 6.2, simulated: result ?? 3.3 },
  ];

  const barData = [
    { name: "Risk Aversion", value: riskAversion },
    { name: "Disaster Prob.", value: disasterProbability },
    { name: "Disaster Size", value: disasterSize / 10 },
  ];

  function runSimulation() {
    setResult(Number(premium.toFixed(2)));
  }

  async function saveSimulation() {
    if (result === null) {
      alert("Please run the simulation first.");
      return;
    }

    const token = localStorage.getItem("token");

    if (!token) {
      alert("Please login first.");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5050/api/simulations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          name: simulationName || "Equity Premium Simulation",
          riskAversion,
          disasterProbability,
          disasterSize,
          premium: result,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save simulation");
      }

      alert("Simulation saved successfully.");
    } catch (error) {
      console.error(error);
      alert("Backend save failed.");
    }
  }

  return (
    <main className="min-h-screen px-6 py-16 text-white">
      <div className="mx-auto max-w-7xl">
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-black md:text-6xl">
            Equity Premium Simulator
          </h1>
          <p className="mt-4 max-w-3xl text-slate-300">
            Adjust model parameters and test how close your model gets to the historical equity premium.
          </p>
        </motion.div>

        <div className="mt-10 grid gap-8 lg:grid-cols-[420px_1fr]">
          <div className="grid gap-8">
            <Card className="border-blue-500/20 bg-black/40">
              <h2 className="text-2xl font-bold">Model Parameters</h2>

              <label className="mt-6 block">
                <div className="mb-2 text-sm text-slate-300">Simulation Name</div>
                <input
                  type="text"
                  value={simulationName}
                  onChange={(e) => setSimulationName(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-400"
                  placeholder="Example: Sarah’s Disaster Model v1"
                />
              </label>

              <label className="mt-6 block">
                <div className="flex justify-between">
                  <span>Risk Aversion γ</span>
                  <span className="text-blue-400">{riskAversion}</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  step="0.5"
                  value={riskAversion}
                  onChange={(e) => setRiskAversion(Number(e.target.value))}
                  className="mt-3 w-full"
                />
              </label>

              <label className="mt-6 block">
                <div className="flex justify-between">
                  <span>Disaster Probability</span>
                  <span className="text-blue-400">{disasterProbability}%</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  step="0.5"
                  value={disasterProbability}
                  onChange={(e) => setDisasterProbability(Number(e.target.value))}
                  className="mt-3 w-full"
                />
              </label>

              <label className="mt-6 block">
                <div className="flex justify-between">
                  <span>Disaster Size</span>
                  <span className="text-blue-400">{disasterSize}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="60"
                  step="5"
                  value={disasterSize}
                  onChange={(e) => setDisasterSize(Number(e.target.value))}
                  className="mt-3 w-full"
                />
              </label>

              <button
                onClick={runSimulation}
                className="mt-8 w-full rounded-2xl bg-blue-600 px-6 py-4 font-bold shadow-lg shadow-blue-600/30 hover:bg-blue-700"
              >
                Run Simulation
              </button>

              <button
                onClick={saveSimulation}
                className="mt-4 w-full rounded-2xl bg-emerald-600 px-6 py-4 font-bold shadow-lg shadow-emerald-600/30 hover:bg-emerald-700"
              >
                Save Simulation
              </button>

              <div className="mt-6 rounded-2xl border border-blue-500/20 bg-white/5 p-5">
                <p className="text-sm text-slate-400">Simulated Premium</p>
                <p className="mt-2 text-4xl font-black text-emerald-400">
                  {result === null ? "Run first" : `${result}%`}
                </p>
              </div>
            </Card>

            <AIAssistant />
          </div>

          <div className="grid gap-8">
            <Card className="border-blue-500/20 bg-black/40">
              <h2 className="text-2xl font-bold">Model vs Historical Premium</h2>
              <div className="mt-6 h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="year" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ background: "#020617", border: "1px solid #1e293b", color: "#fff" }} />
                    <Line type="monotone" dataKey="historical" stroke="#38bdf8" strokeWidth={3} />
                    <Line type="monotone" dataKey="simulated" stroke="#22c55e" strokeWidth={3} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </Card>

            <Card className="border-blue-500/20 bg-black/40">
              <h2 className="text-2xl font-bold">Parameter Impact</h2>
              <div className="mt-6 h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={barData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="name" stroke="#94a3b8" />
                    <YAxis stroke="#94a3b8" />
                    <Tooltip contentStyle={{ background: "#020617", border: "1px solid #1e293b", color: "#fff" }} />
                    <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
