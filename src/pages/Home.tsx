import { Link } from "react-router-dom";
import { ArrowRight, Truck, Leaf, CreditCard, Gift, ChevronLeft, ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";
import heroImg from "@/assets/hero-sushi.jpg";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { Carousel, CarouselApi, CarouselContent, CarouselItem } from "@/components/ui/carousel";
import { useCatalog } from "@/hooks/useCatalog";

const features = [
  { icon: Truck, title: "Швидка доставка", text: "Доставляємо замовлення від 45 хвилин" },
  { icon: Leaf, title: "Свіжі інгредієнти", text: "Готуємо тільки зі свіжих та якісних продуктів" },
  { icon: CreditCard, title: "Зручна оплата", text: "Готівкою або онлайн під час замовлення" },
  { icon: Gift, title: "Бонусна система", text: "Накопичуй бали та отримуй знижки на замовлення" },
];

export default function Home() {
  const { categories, popularProducts } = useCatalog();
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!carouselApi) return;

    const updateButtons = () => {
      setCanScrollPrev(carouselApi.canScrollPrev());
      setCanScrollNext(carouselApi.canScrollNext());
    };

    updateButtons();
    carouselApi.on("select", updateButtons);
    carouselApi.on("reInit", updateButtons);
    return () => {
      carouselApi.off("select", updateButtons);
      carouselApi.off("reInit", updateButtons);
    };
  }, [carouselApi]);

  return (
    <>
      {/* HERO */}
      <section className="relative h-[80vh] min-h-[560px] max-h-[760px] flex items-center justify-center overflow-hidden">
        <img
          src={heroImg}
          alt="Свіжі суші та роли"
          className="absolute inset-0 h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-hero" />
        <div className="relative container text-center text-surface-dark-foreground space-y-6 max-w-3xl">
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl font-extrabold uppercase leading-[0.95] text-balance">
            Свіжі роли
            <br />
            <span className="text-primary">швидка доставка</span>
          </h1>
          <p className="text-base md:text-lg text-surface-dark-foreground/85 max-w-xl mx-auto">
            Найсмачніші роли та сети з доставкою додому або в офіс
          </p>
          <div className="pt-2">
            <Button asChild variant="hero" size="xl">
              <Link to="/menu">
                Купити <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* POPULAR — horizontal scroll */}
      <section className="py-16 md:py-24">
        <div className="container">
          <div className="flex items-end justify-between gap-4 mb-8 md:mb-10">
            <div>
              <h2 className="font-display text-2xl md:text-4xl font-extrabold uppercase tracking-tight">
                Популярні продукти
              </h2>
              <span className="block h-1 w-16 bg-primary mt-3 rounded-full" />
            </div>
            <div className="hidden md:flex gap-2">
              <button
                onClick={() => carouselApi?.scrollPrev()}
                disabled={!canScrollPrev}
                aria-label="Прокрутити вліво"
                className="h-11 w-11 rounded-full border border-border hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => carouselApi?.scrollNext()}
                disabled={!canScrollNext}
                aria-label="Прокрутити вправо"
                className="h-11 w-11 rounded-full border border-border hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed transition-colors flex items-center justify-center"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>

          <Carousel
            setApi={setCarouselApi}
            opts={{ align: "start", containScroll: "trimSnaps", dragFree: false }}
            className="w-full"
          >
            <CarouselContent className="ml-0 gap-4 md:gap-6 pb-3">
              {popularProducts.map((p) => (
                <CarouselItem
                  key={p.id}
                  className="pl-0 basis-full sm:basis-[48%] md:basis-[31%] lg:basis-[calc((100%-4.5rem)/4)]"
                >
                  <ProductCard product={p} className="h-full w-full" />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="pb-16 md:pb-24">
        <div className="container">
          <div className="mb-8 md:mb-10">
            <h2 className="font-display text-2xl md:text-4xl font-extrabold uppercase tracking-tight">
              Категорії
            </h2>
            <span className="block h-1 w-16 bg-primary mt-3 rounded-full" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 md:gap-4">
            {categories.map((c) => (
              <Link
                key={c.slug}
                to={`/menu?cat=${c.slug}`}
                className="group relative aspect-square rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all"
              >
                <img src={c.image} alt={c.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
                  <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center shadow-md">
                    <span className="h-5 w-5 rounded-full border-[3px] border-primary" />
                  </div>
                  <span className="font-display font-bold text-white text-sm md:text-base text-center">{c.name}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="bg-secondary/60 py-14 md:py-20">
        <div className="container grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {features.map((f) => (
            <div key={f.title} className="text-center space-y-3">
              <div className="mx-auto h-14 w-14 rounded-full border-2 border-primary/30 flex items-center justify-center text-primary">
                <f.icon className="h-6 w-6" />
              </div>
              <h3 className="font-display font-bold text-sm md:text-base uppercase tracking-wide">{f.title}</h3>
              <p className="text-xs md:text-sm text-muted-foreground max-w-[220px] mx-auto leading-relaxed">{f.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
