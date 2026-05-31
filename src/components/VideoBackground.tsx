export default function VideoBackground() {
  return (
    <div className="fixed inset-0 -z-20 overflow-hidden bg-slate-950">
      <video
        autoPlay
        loop
        muted
        playsInline
        className="h-full w-full object-cover opacity-40"
      >
        <source src="/videos/background.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-slate-950/70" />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/50 to-slate-950" />
    </div>
  );
}
