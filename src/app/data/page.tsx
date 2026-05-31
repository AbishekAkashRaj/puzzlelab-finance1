export default function DataHubPage() {
  const datasets = [
    "FRED Macro Data",
    "Historical Stock Returns",
    "Government Bond Returns",
    "Consumption Growth Data",
    "Open Source Asset Pricing Data",
  ];

  return (
    <main className="min-h-screen bg-slate-950 px-6 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold">Data Hub</h1>
        <p className="mt-4 text-slate-400">
          Browse datasets used for asset pricing research and simulations.
        </p>

        <div className="mt-10 grid gap-5">
          {datasets.map((item) => (
            <div
              key={item}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-6"
            >
              <h2 className="text-xl font-bold">{item}</h2>
              <p className="mt-2 text-slate-400">
                Dataset preview and API connection will be added in the next phase.
              </p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
