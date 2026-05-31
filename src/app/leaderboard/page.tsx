"use client";

import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";

type Item = {
  _id: string;
  name: string;
  riskAversion: number;
  disasterProbability: number;
  disasterSize: number;
  premium: number;
};

export default function LeaderboardPage() {
  const [items, setItems] = useState<Item[]>([]);

  useEffect(() => {
    async function load() {
      const res = await fetch("http://127.0.0.1:5050/api/simulations/leaderboard/top");
      const data = await res.json();
      setItems(data);
    }
    load();
  }, []);

  return (
    <main className="min-h-screen px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="flex items-center gap-3 text-4xl font-black">
          <Trophy className="text-yellow-400" />
          Leaderboard
        </h1>

        <div className="mt-10 grid gap-5">
          {items.map((item, index) => (
            <Card key={item._id} className="border-blue-500/20 bg-black/40">
              <div className="grid gap-4 md:grid-cols-[80px_1fr_160px] md:items-center">
                <div className="text-3xl font-black text-blue-400">#{index + 1}</div>
                <div>
                  <h2 className="text-2xl font-bold">{item.name}</h2>
                  <p className="mt-2 text-slate-400">
                    Risk: {item.riskAversion} | Disaster Probability: {item.disasterProbability}% | Disaster Size: {item.disasterSize}%
                  </p>
                </div>
                <div className="text-3xl font-black text-emerald-400">
                  {item.premium}%
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </main>
  );
}
