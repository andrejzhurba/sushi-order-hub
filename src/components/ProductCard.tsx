import { Plus } from "lucide-react";
import { Product, formatPrice } from "@/data/products";
import { useCart } from "@/context/CartContext";

interface Props {
  product: Product;
  className?: string;
}

export function ProductCard({ product, className = "" }: Props) {
  const { add } = useCart();
  return (
    <article
      className={`group flex flex-col bg-card rounded-2xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 ${className}`}
    >
      <div className="aspect-square overflow-hidden bg-muted">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>
      <div className="p-4 md:p-5 flex flex-col flex-1 gap-3">
        <div className="flex-1">
          <h3 className="font-display font-bold text-base md:text-lg leading-snug text-card-foreground line-clamp-2">
            {product.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            {[product.pieces, product.weight].filter(Boolean).join(" / ")}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <span className="font-display text-xl font-extrabold text-card-foreground">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={() => add(product)}
            aria-label={`Додати ${product.name} в кошик`}
            className="h-10 w-10 rounded-xl bg-primary text-primary-foreground hover:bg-primary-glow transition-all flex items-center justify-center shadow-sm hover:shadow-glow active:scale-95"
          >
            <Plus className="h-5 w-5" strokeWidth={3} />
          </button>
        </div>
      </div>
    </article>
  );
}
