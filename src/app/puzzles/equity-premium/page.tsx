import Link from "next/link";

export default function EquityPremiumPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold">Equity Premium Puzzle</h1>

        <p className="mt-5 text-lg text-slate-300">
          The Equity Premium Puzzle asks why stocks have historically earned much higher
          returns than safe assets like government bonds. Standard economic models often
          cannot explain this large gap without assuming very high risk aversion.
        </p>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Simple Explanation</h2>
          <p className="mt-4 text-slate-400">
            If investors dislike risk, stocks should give higher returns than bonds.
            However, the historical difference is larger than many traditional models predict.
            This makes the puzzle important in asset pricing research.
          </p>
        </div>

        <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Key Model Formula</h2>
          <p className="mt-4 text-slate-300">
            Equity Premium ≈ Risk Aversion × Consumption Risk
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-bold">CCAPM</h3>
            <p className="mt-3 text-slate-400">Uses consumption risk to explain asset returns.</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-bold">Rare Disasters</h3>
            <p className="mt-3 text-slate-400">Adds small probability of large economic crashes.</p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
            <h3 className="text-xl font-bold">Habit Formation</h3>
            <p className="mt-3 text-slate-400">Models investor fear when consumption falls near habit level.</p>
          </div>
        </div>

        <Link
          href="/puzzles/equity-premium/simulate"
          className="mt-10 inline-block rounded-xl bg-blue-600 px-6 py-3 font-semibold hover:bg-blue-700"
        >
          Launch Simulator
        </Link>
      </div>
    </main>
  );
}
