export function ProgressBar({ current, total }: { current: number; total: number }) {
  const percentage = Math.min(100, Math.max(0, ((current) / total) * 100));

  return (
    <div className="w-full bg-slate-800 rounded-full h-2 mb-8 overflow-hidden shadow-inner">
      <div
        className="bg-blue-500 h-2 rounded-full transition-all duration-500 ease-out shadow-[0_0_10px_rgba(59,130,246,0.5)]"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
}
