import heroImg from "@/assets/hero-sushi.jpg";

export default function About() {
  return (
    <div className="py-12 md:py-20">
      <div className="container max-w-5xl">
        <h1 className="font-display text-3xl md:text-5xl font-extrabold uppercase mb-4">Про нас</h1>
        <p className="text-muted-foreground text-lg mb-10 max-w-2xl">
          Sushi Drive — служба доставки японської кухні в Києві. Готуємо страви виключно зі свіжих інгредієнтів та з повагою до традицій.
        </p>

        <div className="aspect-[16/8] rounded-3xl overflow-hidden mb-12 shadow-elevated">
          <img src={heroImg} alt="Наша кухня" className="h-full w-full object-cover" />
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[
            { num: "5+", text: "років на ринку Києва" },
            { num: "100+", text: "позицій у меню" },
            { num: "10 000+", text: "задоволених клієнтів" },
          ].map((s) => (
            <div key={s.text} className="text-center">
              <div className="font-display text-5xl font-extrabold text-primary mb-2">{s.num}</div>
              <div className="text-muted-foreground">{s.text}</div>
            </div>
          ))}
        </div>

        <div className="prose prose-neutral max-w-none">
          <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase mb-4">Наша філософія</h2>
          <p className="text-muted-foreground leading-relaxed mb-4">
            Ми віримо, що смачна їжа має бути доступною та швидкою. Кожен рол — це робота наших шеф-кухарів, які пройшли навчання у японських майстрів. Використовуємо охолоджений лосось, свіжий рис, оригінальний норі та натуральні соуси.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            Ваше замовлення формується тільки після того, як ми отримали підтвердження від вас — нічого не лежить заздалегідь. Тому ми гарантуємо свіжість кожної страви.
          </p>
        </div>
      </div>
    </div>
  );
}
