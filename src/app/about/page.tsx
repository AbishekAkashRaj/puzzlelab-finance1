export default function AboutPage() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-4xl">
        <h1 className="text-4xl font-bold">About PuzzleLab Finance</h1>

        <p className="mt-6 text-lg text-slate-300">
          PuzzleLab Finance is an interactive educational and research platform
          for exploring classic asset pricing puzzles.
        </p>

        <p className="mt-4 text-slate-400">
          The platform helps students, researchers, and finance enthusiasts learn
          complex finance theories through simulations, visualizations, datasets,
          and community discussions.
        </p>

        <div className="mt-10 rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <h2 className="text-2xl font-bold">Disclaimer</h2>
          <p className="mt-3 text-slate-400">
            This website is for educational and research purposes only. It does
            not provide financial advice, investment recommendations, or trading
            signals.
          </p>
        </div>
      </div>
    </main>
  );
}
