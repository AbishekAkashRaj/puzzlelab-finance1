import Link from "next/link";

const puzzles = [
  {
    title: "Equity Premium Puzzle",
    description: "Why do stocks earn much higher returns than bonds over long periods?",
    href: "/puzzles/equity-premium",
    status: "Available",
  },
  {
    title: "Dividend Puzzle",
    description: "Why do firms pay dividends when taxes may make them inefficient?",
    href: "#",
    status: "Coming Soon",
  },
  {
    title: "Volatility Smile",
    description: "Why do option prices show implied volatility patterns?",
    href: "#",
    status: "Coming Soon",
  },
];

export default function PuzzlesPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="text-4xl font-bold">Finance Puzzles</h1>
        <p className="mt-4 text-slate-400">
          Explore classic asset pricing puzzles through explanations, data, and simulations.
        </p>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {puzzles.map((puzzle) => (
            <div key={puzzle.title} className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
              <span className="rounded-full bg-blue-600/20 px-3 py-1 text-sm text-blue-300">
                {puzzle.status}
              </span>
              <h2 className="mt-5 text-2xl font-bold">{puzzle.title}</h2>
              <p className="mt-3 text-slate-400">{puzzle.description}</p>

              <Link
                href={puzzle.href}
                className="mt-6 inline-block rounded-xl bg-blue-600 px-5 py-3 font-semibold hover:bg-blue-700"
              >
                Open Puzzle
              </Link>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
