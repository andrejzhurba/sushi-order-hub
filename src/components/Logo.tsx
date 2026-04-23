import { Link } from "react-router-dom";

interface LogoProps {
  variant?: "light" | "dark";
}

export function Logo({ variant = "light" }: LogoProps) {
  const textColor = variant === "light" ? "text-surface-dark-foreground" : "text-foreground";
  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="Sushi Drive — головна">
      <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary shadow-glow transition-transform group-hover:scale-105">
        <span className="absolute inset-1 rounded-full border-2 border-surface-dark-foreground/90" />
        <span className="relative h-2 w-5 rounded-sm bg-surface-dark-foreground/95" />
      </span>
      <span className={`font-display text-lg font-extrabold tracking-tight ${textColor}`}>
        SUSHI <span className="text-primary">DRIVE</span>
      </span>
    </Link>
  );
}
