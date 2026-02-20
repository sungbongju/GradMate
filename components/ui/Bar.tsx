"use client";

interface BarProps {
  v: number;
  max: number;
  color?: string;
}

export function Bar({ v, max, color }: BarProps) {
  const pct = Math.min((v / max) * 100, 100);
  return (
    <div className="h-1.5 bg-[#ebebeb] rounded-full overflow-hidden">
      <div
        data-testid="bar-fill"
        className="h-full rounded-full transition-[width] duration-[0.6s] ease-in-out"
        style={{
          width: `${pct}%`,
          background: color ?? "var(--accent)",
        }}
      />
    </div>
  );
}
