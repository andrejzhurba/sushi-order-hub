import { Truck, Clock, MapPin, CreditCard, Banknote } from "lucide-react";

export default function Delivery() {
  return (
    <div className="py-12 md:py-20">
      <div className="container max-w-4xl">
        <h1 className="font-display text-3xl md:text-5xl font-extrabold uppercase mb-4">Доставка та оплата</h1>
        <p className="text-muted-foreground text-lg mb-12">Швидко, чесно та зручно</p>

        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {[
            { icon: Truck, title: "Безкоштовно від 45 ₴", text: "По всьому Києву безкоштовна доставка для замовлень від 45 ₴." },
            { icon: Clock, title: "Час доставки", text: "Готуємо та доставляємо приблизно за 45–75 хвилин." },
            { icon: MapPin, title: "Зона доставки", text: "Весь Київ. Передмістя — за домовленістю." },
            { icon: Clock, title: "Графік роботи", text: "Щодня з 10:00 до 22:00. Останнє замовлення о 21:30." },
          ].map((b) => (
            <div key={b.title} className="p-6 rounded-2xl bg-secondary/50 border">
              <div className="h-12 w-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-4">
                <b.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-lg mb-2">{b.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>

        <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase mb-6">Оплата</h2>
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="p-6 rounded-2xl border flex items-start gap-4">
            <Banknote className="h-8 w-8 text-primary shrink-0" />
            <div>
              <h3 className="font-bold mb-1">Готівкою кур'єру</h3>
              <p className="text-sm text-muted-foreground">При отриманні замовлення</p>
            </div>
          </div>
          <div className="p-6 rounded-2xl border flex items-start gap-4">
            <CreditCard className="h-8 w-8 text-primary shrink-0" />
            <div>
              <h3 className="font-bold mb-1">Картою онлайн</h3>
              <p className="text-sm text-muted-foreground">LiqPay: Visa, Mastercard, Apple Pay, Google Pay</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
