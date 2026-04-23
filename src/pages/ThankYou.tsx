import { CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function ThankYou() {
  return (
    <div className="py-20 md:py-32">
      <div className="container max-w-xl text-center">
        <div className="mx-auto h-20 w-20 rounded-full bg-primary/10 text-primary flex items-center justify-center mb-6">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h1 className="font-display text-3xl md:text-5xl font-extrabold uppercase mb-4">Дякуємо за замовлення!</h1>
        <p className="text-muted-foreground text-lg mb-8">
          Ми вже отримали ваше замовлення. Найближчим часом наш менеджер зателефонує для підтвердження.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Button asChild variant="hero" size="lg">
            <Link to="/menu">Повернутися до меню</Link>
          </Button>
          <Button asChild variant="outline" size="lg">
            <Link to="/">На головну</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
