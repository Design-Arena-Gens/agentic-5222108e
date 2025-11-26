export function ProgressBar({ value }: { value: number }) {
  const clamped = Math.max(0, Math.min(100, value ?? 0));
  return (
    <div className="h-2 w-full rounded bg-white/10 overflow-hidden">
      <div className="h-full bg-brand-500 transition-all" style={{ width: `${clamped}%` }} />
    </div>
  );
}
