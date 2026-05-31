export default function AnimatedBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-slate-950">
      <div className="absolute left-1/4 top-20 h-72 w-72 animate-pulse rounded-full bg-blue-600/20 blur-3xl" />
      <div className="absolute right-1/4 top-60 h-72 w-72 animate-pulse rounded-full bg-emerald-500/10 blur-3xl" />
      <div className="absolute bottom-20 left-1/3 h-72 w-72 animate-pulse rounded-full bg-purple-600/10 blur-3xl" />
    </div>
  );
}
