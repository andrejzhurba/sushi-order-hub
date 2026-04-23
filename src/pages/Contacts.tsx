import { Phone, Mail, MapPin, Clock, Instagram, Send, Facebook } from "lucide-react";

export default function Contacts() {
  return (
    <div className="py-12 md:py-20">
      <div className="container max-w-5xl">
        <h1 className="font-display text-3xl md:text-5xl font-extrabold uppercase mb-4">Контакти</h1>
        <p className="text-muted-foreground text-lg mb-10">Зв'яжіться з нами зручним способом</p>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-6">
            <a href="tel:+380931234567" className="flex items-start gap-4 p-5 rounded-2xl border hover:border-primary transition-colors">
              <Phone className="h-6 w-6 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-sm text-muted-foreground">Телефон</div>
                <div className="font-display font-bold text-lg">+38 (093) 123 45 67</div>
              </div>
            </a>
            <a href="mailto:sushidrive@gmail.com" className="flex items-start gap-4 p-5 rounded-2xl border hover:border-primary transition-colors">
              <Mail className="h-6 w-6 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-sm text-muted-foreground">Email</div>
                <div className="font-display font-bold text-lg">sushidrive@gmail.com</div>
              </div>
            </a>
            <div className="flex items-start gap-4 p-5 rounded-2xl border">
              <MapPin className="h-6 w-6 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-sm text-muted-foreground">Адреса</div>
                <div className="font-display font-bold text-lg">м. Київ, вул. Суші, 1</div>
              </div>
            </div>
            <div className="flex items-start gap-4 p-5 rounded-2xl border">
              <Clock className="h-6 w-6 text-primary shrink-0 mt-0.5" />
              <div>
                <div className="text-sm text-muted-foreground">Графік</div>
                <div className="font-display font-bold text-lg">Щодня з 10:00 до 22:00</div>
              </div>
            </div>

            <div>
              <div className="text-sm text-muted-foreground mb-3">Соціальні мережі</div>
              <div className="flex gap-3">
                {[Instagram, Send, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="h-12 w-12 rounded-full bg-secondary hover:bg-primary hover:text-primary-foreground transition-colors flex items-center justify-center">
                    <Icon className="h-5 w-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-2xl overflow-hidden border min-h-[400px] bg-muted">
            <iframe
              title="Sushi Drive на мапі"
              src="https://www.openstreetmap.org/export/embed.html?bbox=30.4226%2C50.4051%2C30.6226%2C50.5051&layer=mapnik"
              className="h-full w-full min-h-[400px] border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
