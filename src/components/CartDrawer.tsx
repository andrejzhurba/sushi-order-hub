import { useNavigate } from "react-router-dom";
import { Minus, Plus, ShoppingBag, X } from "lucide-react";
import { DELIVERY_ZONES, useCart } from "@/context/CartContext";
import { formatPrice } from "@/data/products";
import { Button } from "@/components/ui/button";

export function CartDrawer() {
  const {
    items,
    isOpen,
    setOpen,
    setQty,
    totalPrice,
    totalQty,
    deliveryMethod,
    setDeliveryMethod,
    deliveryZone,
    setDeliveryZone,
    deliveryFee,
    grandTotal,
  } = useCart();
  const navigate = useNavigate();

  const checkout = () => {
    setOpen(false);
    navigate("/checkout");
  };

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />
      <aside
        className={`fixed top-0 right-0 z-50 h-full w-full sm:w-[420px] bg-background shadow-elevated transition-transform duration-300 flex flex-col ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-label="Кошик"
      >
        <header className="flex items-center justify-between p-5 border-b">
          <h2 className="font-display text-xl font-extrabold">Ваше замовлення</h2>
          <button onClick={() => setOpen(false)} aria-label="Закрити" className="h-10 w-10 rounded-full hover:bg-muted flex items-center justify-center">
            <X className="h-5 w-5" />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center gap-3 py-20">
              <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center">
                <ShoppingBag className="h-7 w-7 text-muted-foreground" />
              </div>
              <p className="text-muted-foreground">Кошик порожній</p>
              <Button variant="outline" onClick={() => { setOpen(false); navigate("/menu"); }}>
                Перейти до меню
              </Button>
            </div>
          ) : (
            items.map(({ product, qty }) => (
              <div key={product.id} className="flex gap-3 py-2">
                <img src={product.image} alt={product.name} className="h-20 w-20 rounded-xl object-cover bg-muted" />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm leading-snug line-clamp-2">{product.name}</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">{product.weight}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-1 bg-muted rounded-full">
                      <button onClick={() => setQty(product.id, qty - 1)} className="h-8 w-8 rounded-full hover:bg-background flex items-center justify-center" aria-label="Менше">
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-sm font-semibold">{qty}</span>
                      <button onClick={() => setQty(product.id, qty + 1)} className="h-8 w-8 rounded-full hover:bg-background flex items-center justify-center" aria-label="Більше">
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                    <span className="font-display font-bold">{formatPrice(product.price * qty)}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <footer className="border-t p-5 space-y-4 bg-secondary/40">
            <div className="space-y-3">
              <p className="text-sm font-semibold">Спосіб доставки</p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setDeliveryMethod("pickup")}
                  className={`h-10 rounded-lg text-sm font-semibold border transition-colors ${
                    deliveryMethod === "pickup"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  Самовивіз
                </button>
                <button
                  onClick={() => setDeliveryMethod("delivery")}
                  className={`h-10 rounded-lg text-sm font-semibold border transition-colors ${
                    deliveryMethod === "delivery"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border bg-background hover:border-primary/40"
                  }`}
                >
                  Доставка
                </button>
              </div>
              {deliveryMethod === "delivery" && (
                <label className="block">
                  <span className="text-xs text-muted-foreground">Район доставки</span>
                  <select
                    value={deliveryZone}
                    onChange={(e) => setDeliveryZone(e.target.value)}
                    className="mt-1 h-10 w-full rounded-lg border border-border bg-background px-3 text-sm"
                  >
                    {DELIVERY_ZONES.map((zone) => (
                      <option key={zone.id} value={zone.id}>
                        {zone.name} (+{formatPrice(zone.fee)})
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>

            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Товари</span>
              <span className="font-semibold">{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Доставка</span>
              <span className="font-semibold">{deliveryMethod === "pickup" ? "Самовивіз (0 ₴)" : formatPrice(deliveryFee)}</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="font-display text-lg font-bold">Разом</span>
              <span className="font-display text-2xl font-extrabold">{formatPrice(grandTotal)}</span>
            </div>
            <Button onClick={checkout} variant="hero" size="lg" className="w-full">
              Оформити замовлення ({totalQty})
            </Button>
          </footer>
        )}
      </aside>
    </>
  );
}
