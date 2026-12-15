import { ArrowRight, ArrowUpRight } from "lucide-react";

export function Brand({ inverted = false }: { inverted?: boolean }) {
  return (
    <a href="#beranda" className="brand" style={inverted ? { color: "#fff" } : undefined}>
      <svg viewBox="0 0 40 36" width="32" height="28" fill={inverted ? "#a78bfa" : "var(--iris)"} aria-hidden="true">
        <path d="M0 33 9 3h9L9 33zM22 33l9-30h9l-9 30z" />
        <path d="M9 3h9l13 30h-9z" opacity=".7" />
      </svg>
      <span>NAYAKA</span>
    </a>
  );
}

export function DemoButton({ small = false, label }: { small?: boolean; label?: string }) {
  return (
    <a className="btn" href="#demo">
      {label ?? (small ? "Buka Demo" : "Lihat Demo Interaktif")}
      {small ? <ArrowUpRight size={16} /> : <ArrowRight size={16} />}
    </a>
  );
}
