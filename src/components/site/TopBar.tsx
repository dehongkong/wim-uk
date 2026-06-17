export function TopBar() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-[1200px] px-6 py-2 flex items-center justify-between text-[11px] tracking-[0.18em] uppercase font-display">
        <span>Founded 2006 · London</span>
        <div className="hidden sm:flex items-center gap-5">
          <a href="#" className="hover:opacity-70">Twitter</a>
          <a href="#" className="hover:opacity-70">LinkedIn</a>
          <a href="#" className="hover:opacity-70">Instagram</a>
        </div>
      </div>
    </div>
  );
}
