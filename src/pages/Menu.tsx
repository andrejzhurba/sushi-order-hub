import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { ProductCard } from "@/components/ProductCard";
import { useCatalog } from "@/hooks/useCatalog";

export default function Menu() {
  const { categories, products } = useCatalog();
  const [params, setParams] = useSearchParams();
  const active = params.get("cat") ?? "all";

  const filtered = useMemo(
    () => (active === "all" ? products : products.filter((p) => p.category === active)),
    [active]
  );

  const grouped = useMemo(() => {
    if (active !== "all") return null;
    return categories.map((c) => ({
      cat: c,
      items: products.filter((p) => p.category === c.slug),
    }));
  }, [active]);

  const setCat = (slug: string) => {
    if (slug === "all") setParams({});
    else setParams({ cat: slug });
  };

  return (
    <div className="py-10 md:py-16">
      <div className="container">
        <header className="mb-8 md:mb-10">
          <h1 className="font-display text-3xl md:text-5xl font-extrabold uppercase tracking-tight">Меню</h1>
          <p className="text-muted-foreground mt-2">Близько 100 позицій — оберіть категорію</p>
        </header>

        {/* Category pills */}
        <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-2 mb-8 md:mb-10 -mx-4 px-4 sticky top-16 md:top-20 bg-background/95 backdrop-blur z-20 py-3 border-b">
          <button
            onClick={() => setCat("all")}
            className={`shrink-0 px-5 h-10 rounded-full text-sm font-semibold transition-colors ${
              active === "all" ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/70"
            }`}
          >
            Всі
          </button>
          {categories.map((c) => (
            <button
              key={c.slug}
              onClick={() => setCat(c.slug)}
              className={`shrink-0 px-5 h-10 rounded-full text-sm font-semibold transition-colors ${
                active === c.slug ? "bg-primary text-primary-foreground" : "bg-secondary hover:bg-secondary/70"
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {grouped ? (
          <div className="space-y-14">
            {grouped.map(({ cat, items }) => (
              <section key={cat.slug} id={cat.slug}>
                <h2 className="font-display text-2xl md:text-3xl font-extrabold uppercase mb-6">
                  {cat.name}
                  <span className="ml-3 text-sm font-medium text-muted-foreground">({items.length})</span>
                </h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
                  {items.map((p) => (
                    <ProductCard key={p.id} product={p} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
