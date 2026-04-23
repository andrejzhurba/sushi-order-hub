import { useForm } from "react-hook-form";
import { DELIVERY_ZONES, useCart } from "@/context/CartContext";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { formatPrice } from "@/data/products";
import { Select } from "@/components/ui/select";
import { SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Clock, MapPin, CreditCard, Banknote, Phone, User } from "lucide-react";

export default function Checkout() {
  const { clear, items, totalPrice, deliveryMethod, deliveryZone, deliveryFee, grandTotal } = useCart();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      phone: "",
      address: "",
      time: "ASAP",
      payment: "cash",
      comment: "",
    },
  });

  const onSubmit = (data: any) => {
    // Here you could send data to backend
    clear();
    navigate("/thank-you");
  };

  const zoneName = DELIVERY_ZONES.find((z) => z.id === deliveryZone)?.name ?? "—";

  return (
    <div className="py-12 md:py-20">
      <div className="container max-w-4xl mx-auto">
        <h1 className="font-display text-3xl md:text-5xl font-extrabold uppercase mb-6">
          Оформлення замовлення
        </h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="rounded-xl border bg-secondary/30 p-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Товари</span>
              <span>{formatPrice(totalPrice)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">
                {deliveryMethod === "pickup" ? "Самовивіз" : `Доставка (${zoneName})`}
              </span>
              <span>{deliveryMethod === "pickup" ? "0 ₴" : formatPrice(deliveryFee)}</span>
            </div>
            <div className="flex justify-between items-baseline pt-1">
              <span className="font-display font-bold">Разом до оплати</span>
              <span className="font-display text-2xl font-extrabold">{formatPrice(grandTotal)}</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="name">Ваше ім'я *</Label>
              <Input
                id="name"
                placeholder="Введіть ваше ім'я"
                {...register("name", { required: "Обов'язкове поле" })}
              />
              {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
            </div>
            <div>
              <Label htmlFor="phone">Телефон *</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="+380 (__) ___-__-__"
                {...register("phone", {
                  required: "Обов'язкове поле",
                  pattern: {
                    value: /^\+380\d{9}$/,
                    message: "Введіть коректний номер телефону",
                  },
                })}
              />
              {errors.phone && <p className="text-sm text-destructive">{errors.phone.message}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="address">
              {deliveryMethod === "pickup" ? "Адреса (не обов'язково для самовивозу)" : "Адреса доставки *"}
            </Label>
            <Input
              id="address"
              placeholder="Вулиця, будинок, квартира, під’їзд, код домофонu"
              {...register("address", { required: deliveryMethod === "delivery" ? "Обов'язкове поле" : false })}
            />
            {errors.address && <p className="text-sm text-destructive">{errors.address.message}</p>}
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <Label htmlFor="time">Час доставки</Label>
              <Select defaultValue="ASAP" onValueChange={(v) => {}}> {/* Controlled via register */}
                <SelectTrigger {...register("time")}>
                  <SelectValue placeholder="Оберіть час" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ASAP">Швидко</SelectItem>
                  <SelectItem value="12:00">12:00</SelectItem>
                  <SelectItem value="13:00">13:00</SelectItem>
                  <SelectItem value="14:00">14:00</SelectItem>
                  <SelectItem value="15:00">15:00</SelectItem>
                  <SelectItem value="16:00">16:00</SelectItem>
                  <SelectItem value="17:00">17:00</SelectItem>
                  <SelectItem value="18:00">18:00</SelectItem>
                  <SelectItem value="19:00">19:00</SelectItem>
                  <SelectItem value="20:00">20:00</SelectItem>
                  <SelectItem value="21:00">21:00</SelectItem>
                </SelectContent>
              </Select>
              {errors.time && <p className="text-sm text-destructive">{errors.time.message}</p>}
            </div>

            <div>
              <Label htmlFor="payment">Спосіб оплати</Label>
              <Select defaultValue="cash" onValueChange={(v) => {}}>
                <SelectTrigger {...register("payment")}>
                  <SelectValue placeholder="Оберіть спосіб" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="cash">
                    <div className="flex items-center gap-3">
                      <Banknote className="h-4 w-4" />
                      <span>Готівкою кур’єру</span>
                    </div>
                  </SelectItem>
                  <SelectItem value="card">
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-4 w-4" />
                      <span>Картою онлайн (LiqPay)</span>
                    </div>
                  </SelectItem>
                </SelectContent>
              </Select>
              {errors.payment && <p className="text-sm text-destructive">{errors.payment.message}</p>}
            </div>
          </div>

          <div>
            <Label htmlFor="comment">Коментар до замовлення (не обов’язково)</Label>
            <Textarea
              id="comment"
              placeholder="Наприклад, Без гострої, додати солодкий соус..."
              {...register("comment")}
            />
          </div>

          <div className="flex justify-end pt-4">
            <Button type="submit" variant="hero" size="lg" className="w-[220px]">
              Оформити замовлення
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}