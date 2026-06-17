export function Kicker({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-px w-12 bg-primary" />
      <span className="kicker text-primary">{label}</span>
    </div>
  );
}
