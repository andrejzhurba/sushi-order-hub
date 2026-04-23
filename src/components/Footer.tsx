import { Link } from "react-router-dom";
import { Instagram, Send, Facebook, Phone, Clock, MapPin, Mail } from "lucide-react";
import { Logo } from "./Logo";
import { useCatalog } from "@/hooks/useCatalog";

export function Footer() {
  const { categories } = useCatalog();
  return (
    <footer className="bg-surface-dark text-surface-dark-foreground">
      <div className="container py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-5">
          <Logo />
          <p className="text-sm text-surface-dark-foreground/70 leading-relaxed max-w-xs">
            Смачні роли та сети з доставкою додому або в офіс. Готуємо з любов'ю для наших клієнтів.
          </p>
          <div className="flex gap-3">
            {[Instagram, Send, Facebook].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="social"
                className="h-10 w-10 rounded-full bg-white/5 hover:bg-primary transition-colors flex items-center justify-center"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider mb-5">Меню</h3>
          <ul className="space-y-3 text-sm text-surface-dark-foreground/70">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link to={`/menu?cat=${c.slug}`} className="hover:text-primary transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider mb-5">Інформація</h3>
          <ul className="space-y-3 text-sm text-surface-dark-foreground/70">
            <li><Link to="/delivery" className="hover:text-primary transition-colors">Доставка</Link></li>
            <li><Link to="/delivery" className="hover:text-primary transition-colors">Оплата</Link></li>
            <li><Link to="/about" className="hover:text-primary transition-colors">Про нас</Link></li>
            <li><Link to="/contacts" className="hover:text-primary transition-colors">Контакти</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-bold uppercase tracking-wider mb-5">Контакти</h3>
          <ul className="space-y-3 text-sm text-surface-dark-foreground/70">
            <li className="flex items-start gap-3">
              <Phone className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <a href="tel:+380931234567" className="hover:text-primary transition-colors">+38 (093) 123 45 67</a>
            </li>
            <li className="flex items-start gap-3">
              <Clock className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <span>Щодня з 10:00 до 22:00</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <span>м. Київ, вул. Суші, 1</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              <a href="mailto:sushidrive@gmail.com" className="hover:text-primary transition-colors">sushidrive@gmail.com</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5">
        <div className="container py-5 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-surface-dark-foreground/50">
          <span>© {new Date().getFullYear()} Sushi Drive. Всі права захищені.</span>
          <Link to="#" className="hover:text-primary transition-colors">Політика конфіденційності</Link>
        </div>
      </div>
    </footer>
  );
}
