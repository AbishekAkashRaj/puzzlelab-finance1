export default function LearnPage() {
  const articles = [
    "What is the Equity Premium Puzzle?",
    "Introduction to Asset Pricing Models",
    "CAPM vs Consumption CAPM",
    "Rare Disaster Theory Explained",
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold">Learn</h1>
        <p className="mt-4 text-slate-400">
          Read simple explanations, tutorials, and research summaries about finance puzzles.
        </p>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {articles.map((article) => (
            <div
              key={article}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <h2 className="text-xl font-bold">{article}</h2>
              <p className="mt-3 text-slate-400">
                Article content will be added in the next phase.
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
