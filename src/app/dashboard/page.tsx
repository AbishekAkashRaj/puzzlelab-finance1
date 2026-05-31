"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";

type Simulation = {
  _id: string;
  name: string;
  riskAversion: number;
  disasterProbability: number;
  disasterSize: number;
  premium: number;
  createdAt: string;
};

export default function DashboardPage() {
  const router = useRouter();
  const [simulations, setSimulations] = useState<Simulation[]>([]);
  const [loading, setLoading] = useState(true);

  async function loadSimulations() {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch("http://127.0.0.1:5050/api/simulations", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setSimulations(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error(error);
      setSimulations([]);
    } finally {
      setLoading(false);
    }
  }

  async function deleteSimulation(id: string) {
    const token = localStorage.getItem("token");

    if (!token) {
      router.push("/login");
      return;
    }

    if (!confirm("Delete this simulation?")) return;

    try {
      const res = await fetch(`http://127.0.0.1:5050/api/simulations/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (res.ok) {
        setSimulations(simulations.filter((sim) => sim._id !== id));
        alert("Simulation deleted successfully.");
      } else {
        alert("Delete failed.");
      }
    } catch (error) {
      console.error(error);
      alert("Server error.");
    }
  }

  useEffect(() => {
    loadSimulations();
  }, []);

  return (
    <main className="min-h-screen px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-black">My Dashboard</h1>
        <p className="mt-4 text-slate-400">Only your saved simulations appear here.</p>

        <div className="mt-10 grid gap-6">
          {loading ? (
            <Card className="bg-black/40">
              <p>Loading simulations...</p>
            </Card>
          ) : simulations.length === 0 ? (
            <Card className="bg-black/40">
              <p>No saved simulations yet.</p>
            </Card>
          ) : (
            simulations.map((sim) => (
              <Card key={sim._id} className="border-blue-500/20 bg-black/40">
                <h2 className="text-2xl font-bold">{sim.name}</h2>

                <div className="mt-5 grid gap-4 md:grid-cols-4">
                  <p>Risk Aversion: {sim.riskAversion}</p>
                  <p>Disaster Probability: {sim.disasterProbability}%</p>
                  <p>Disaster Size: {sim.disasterSize}%</p>
                  <p className="font-bold text-emerald-400">Premium: {sim.premium}%</p>
                </div>

                <button
                  onClick={() => deleteSimulation(sim._id)}
                  className="mt-6 rounded-xl bg-red-600 px-5 py-3 font-bold hover:bg-red-700"
                >
                  Delete Simulation
                </button>
              </Card>
            ))
          )}
        </div>
      </div>
    </main>
  );
}
