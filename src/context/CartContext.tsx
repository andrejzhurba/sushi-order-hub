import { createContext, useContext, useEffect, useMemo, useState, ReactNode } from "react";
import { Product } from "@/data/products";

export interface CartItem {
  product: Product;
  qty: number;
}

export type DeliveryMethod = "pickup" | "delivery";

export const DELIVERY_ZONES = [
  { id: "center", name: "Центр", fee: 79 },
  { id: "left-bank", name: "Лівий берег", fee: 99 },
  { id: "right-bank", name: "Правий берег", fee: 119 },
  { id: "suburb", name: "Передмістя", fee: 149 },
] as const;

interface CartContextValue {
  items: CartItem[];
  add: (p: Product) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  deliveryMethod: DeliveryMethod;
  setDeliveryMethod: (method: DeliveryMethod) => void;
  deliveryZone: string;
  setDeliveryZone: (zoneId: string) => void;
  deliveryFee: number;
  totalQty: number;
  totalPrice: number;
  grandTotal: number;
  isOpen: boolean;
  setOpen: (v: boolean) => void;
}

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "sushi-drive-cart-v1";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [deliveryMethod, setDeliveryMethod] = useState<DeliveryMethod>("delivery");
  const [deliveryZone, setDeliveryZone] = useState<string>(DELIVERY_ZONES[0].id);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        setItems(parsed.items ?? []);
        setDeliveryMethod(parsed.deliveryMethod ?? "delivery");
        setDeliveryZone(parsed.deliveryZone ?? DELIVERY_ZONES[0].id);
      }
    } catch {}
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, deliveryMethod, deliveryZone }));
  }, [items, deliveryMethod, deliveryZone]);

  const value: CartContextValue = useMemo(() => {
    const totalQty = items.reduce((s, i) => s + i.qty, 0);
    const totalPrice = items.reduce((s, i) => s + i.qty * i.product.price, 0);
    const selectedZone = DELIVERY_ZONES.find((z) => z.id === deliveryZone) ?? DELIVERY_ZONES[0];
    const deliveryFee = deliveryMethod === "pickup" ? 0 : selectedZone.fee;
    const grandTotal = totalPrice + deliveryFee;
    return {
      items,
      totalQty,
      totalPrice,
      deliveryMethod,
      setDeliveryMethod,
      deliveryZone,
      setDeliveryZone,
      deliveryFee,
      grandTotal,
      isOpen,
      setOpen,
      add: (p) =>
        setItems((prev) => {
          const idx = prev.findIndex((i) => i.product.id === p.id);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
            return next;
          }
          return [...prev, { product: p, qty: 1 }];
        }),
      remove: (id) => setItems((prev) => prev.filter((i) => i.product.id !== id)),
      setQty: (id, qty) =>
        setItems((prev) =>
          qty <= 0
            ? prev.filter((i) => i.product.id !== id)
            : prev.map((i) => (i.product.id === id ? { ...i, qty } : i))
        ),
      clear: () => setItems([]),
    };
  }, [items, isOpen, deliveryMethod, deliveryZone]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
