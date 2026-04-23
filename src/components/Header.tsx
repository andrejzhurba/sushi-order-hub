import { Link, NavLink } from "react-router-dom";
import { Menu, Phone, ShoppingCart, X } from "lucide-react";
import { useState } from "react";
import { Logo } from "./Logo";
import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";

const links = [
  { to: "/menu", label: "Меню" },
  { to: "/delivery", label: "Доставка" },
  { to: "/about", label: "Про нас" },
  { to: "/contacts", label: "Контакти" },
];

export function Header() {
  const { totalQty, setOpen } = useCart();
  const [mobile, setMobile] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-surface-dark/95 backdrop-blur-md border-b border-white/5">
      <div className="container flex h-16 md:h-20 items-center justify-between gap-4">
        <Logo />

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) =>
                `text-sm font-medium transition-colors ${
                  isActive ? "text-primary" : "text-surface-dark-foreground/80 hover:text-primary"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2 md:gap-4">
          <a
            href="tel:+380931234567"
            className="hidden md:flex items-center gap-2 text-sm font-semibold text-surface-dark-foreground hover:text-primary transition-colors"
          >
            <Phone className="h-4 w-4 text-primary" />
            +38 (093) 123 45 67
          </a>

          <button
            onClick={() => setOpen(true)}
            aria-label="Кошик"
            className="relative flex h-11 w-11 items-center justify-center rounded-full bg-white/5 hover:bg-white/10 transition-colors text-surface-dark-foreground"
          >
            <ShoppingCart className="h-5 w-5" />
            {totalQty > 0 && (
              <span className="absolute -top-1 -right-1 h-5 min-w-5 px-1 rounded-full bg-primary text-[11px] font-bold text-primary-foreground flex items-center justify-center">
                {totalQty}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobile((v) => !v)}
            aria-label="Меню"
            className="lg:hidden flex h-11 w-11 items-center justify-center rounded-full bg-white/5 text-surface-dark-foreground"
          >
            {mobile ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobile && (
        <div className="lg:hidden border-t border-white/5 bg-surface-dark">
          <div className="container py-4 flex flex-col gap-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setMobile(false)}
                className={({ isActive }) =>
                  `px-3 py-3 rounded-lg text-base font-medium ${
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-surface-dark-foreground/80 hover:bg-white/5"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
            <a
              href="tel:+380931234567"
              className="mt-2 px-3 py-3 rounded-lg text-base font-semibold text-surface-dark-foreground flex items-center gap-2"
            >
              <Phone className="h-4 w-4 text-primary" /> +38 (093) 123 45 67
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
