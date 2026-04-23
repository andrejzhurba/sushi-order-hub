import rolls from "@/assets/cat-rolls.jpg";
import sets from "@/assets/cat-sets.jpg";
import gunkan from "@/assets/cat-gunkan.jpg";
import baked from "@/assets/cat-baked.jpg";
import soups from "@/assets/cat-soups.jpg";
import drinks from "@/assets/cat-drinks.jpg";
import img1_1 from "@/assets/image-1 (1).png";
import img1_8 from "@/assets/image-1 (8).png";
import img1 from "@/assets/image-1.png";
import img2_1 from "@/assets/image-2 (1).png";
import img2_8 from "@/assets/image-2 (8).png";
import img2 from "@/assets/image-2.png";
import img3_1 from "@/assets/image-3 (1).png";
import img3_8 from "@/assets/image-3 (8).png";
import img3 from "@/assets/image-3.png";
import img4_1 from "@/assets/image-4 (1).png";
import img4_8 from "@/assets/image-4 (8).png";
import img4 from "@/assets/image-4.png";
import img5_1 from "@/assets/image-5 (1).png";
import img5_8 from "@/assets/image-5 (8).png";
import img5 from "@/assets/image-5.png";
import img1_10 from "@/assets/image-1 (10).png";
import img2_10 from "@/assets/image-2 (10).png";
import img3_10 from "@/assets/image-3 (10).png";
import img4_10 from "@/assets/image-4 (10).png";
import img1_11 from "@/assets/image-1 (11).png";
import img2_11 from "@/assets/image-2 (11).png";
import img3_11 from "@/assets/image-3 (11).png";
import img4_11 from "@/assets/image-4 (11).png";
import img1_13 from "@/assets/image-1 (13).png";
import img2_13 from "@/assets/image-2 (13).png";
import img3_13 from "@/assets/image-3 (13).png";
import img4_13 from "@/assets/image-4 (13).png";
import img5_9 from "@/assets/image-5 (9).png";
import img1_14 from "@/assets/image-1 (14).png";
import img2_14 from "@/assets/image-2 (14).png";
import img3_14 from "@/assets/image-3 (14).png";
import img4_14 from "@/assets/image-4 (14).png";
import img5_10 from "@/assets/image-5 (10).png";

export type CategorySlug = "roli" | "seti" | "gunkani" | "zapecheni" | "supy" | "napoyi";

export interface Category {
  slug: CategorySlug;
  name: string;
  image: string;
}

export interface Product {
  id: string;
  name: string;
  category: CategorySlug;
  price: number;
  weight: string;
  pieces?: string;
  image: string;
  description: string;
  popular?: boolean;
}

export const categories: Category[] = [
  { slug: "roli", name: "Роли", image: rolls },
  { slug: "seti", name: "Сети", image: sets },
  { slug: "gunkani", name: "Гункані", image: gunkan },
  { slug: "zapecheni", name: "Запечені роли", image: baked },
  { slug: "supy", name: "Супи", image: soups },
  { slug: "napoyi", name: "Напої", image: drinks },
];

const categoryImage: Record<CategorySlug, string> = {
  roli: rolls,
  seti: sets,
  gunkani: gunkan,
  zapecheni: baked,
  supy: soups,
  napoyi: drinks,
};

const rollImages: Record<string, string> = {
  "Манго рол": img1_1,
  "Канада": img1_8,
  "Аляска": img1,
  "Бостон": img2_1,
  "Чікаго": img2_8,
  "Майамі": img2,
  "Токіо": img3_1,
  "Кіото": img3_8,
  "Осака": img3,
  "Сакура": img4_1,
  "Унагі рол": img4_8,
  "Вегетаріанський": img4,
  "Спайсі тунець": img5_1,
  "Спайсі лосось": img5_8,
  "Спайсі краб": img5,
  "Дракон": img1_10,
  "Зелений дракон": img2_10,
  "Червоний дракон": img3_10,
  "Бонзай": img4_10,
  "Філадельфія класік": img4_11,
  "Філадельфія люкс": img1_11,
  "Каліфорнія з крабом": img2_11,
  "Каліфорнія з лососем": img3_11,
};

const setImages: Record<string, string> = {
  "Філадельфія сет": img3_13,
  "Драйв сет": img4_13,
  "Сет Лосось": img5_9,
  "Темпура сет": img1_13,
  "Каліфорнія сет": img2_13,
  "Драгон сет": img3_14,
  "Гранд сет": img4_14,
  "Майстер сет": img5_10,
  "Веган сет": img1_14,
  "Спайсі сет": img2_14,
};

// ~100 demo products. Easy to edit later from admin/Woo.
const raw: Array<Omit<Product, "id" | "image"> & { image?: string }> = [
  // Роли (24)
  { name: "Філадельфія класік", category: "roli", price: 289, weight: "260 г", pieces: "8 шт", description: "Лосось, вершковий сир, огірок, авокадо", popular: true },
  { name: "Філадельфія люкс", category: "roli", price: 329, weight: "270 г", pieces: "8 шт", description: "Лосось, вершковий сир, ікра масаго" },
  { name: "Каліфорнія з крабом", category: "roli", price: 259, weight: "250 г", pieces: "8 шт", description: "Краб, авокадо, огірок, тобіко", popular: true },
  { name: "Каліфорнія з лососем", category: "roli", price: 279, weight: "250 г", pieces: "8 шт", description: "Лосось, авокадо, огірок, кунжут" },
  { name: "Дракон", category: "roli", price: 309, weight: "280 г", pieces: "8 шт", description: "Вугор, авокадо, унагі-соус" },
  { name: "Зелений дракон", category: "roli", price: 299, weight: "270 г", pieces: "8 шт", description: "Авокадо, огірок, тунець" },
  { name: "Червоний дракон", category: "roli", price: 319, weight: "280 г", pieces: "8 шт", description: "Лосось, тунець, ікра масаго" },
  { name: "Бонзай", category: "roli", price: 269, weight: "240 г", pieces: "8 шт", description: "Курка, помідор, салат, соус" },
  { name: "Манго рол", category: "roli", price: 289, weight: "250 г", pieces: "8 шт", description: "Лосось, манго, вершковий сир" },
  { name: "Канада", category: "roli", price: 309, weight: "270 г", pieces: "8 шт", description: "Лосось, авокадо, ікра тобіко" },
  { name: "Аляска", category: "roli", price: 279, weight: "250 г", pieces: "8 шт", description: "Лосось, огірок, вершковий сир" },
  { name: "Бостон", category: "roli", price: 299, weight: "260 г", pieces: "8 шт", description: "Креветка, огірок, авокадо" },
  { name: "Чікаго", category: "roli", price: 289, weight: "260 г", pieces: "8 шт", description: "Курка терияки, огірок, сир" },
  { name: "Майамі", category: "roli", price: 269, weight: "240 г", pieces: "8 шт", description: "Тунець, авокадо, кунжут" },
  { name: "Токіо", category: "roli", price: 259, weight: "230 г", pieces: "8 шт", description: "Креветка, огірок, тобіко" },
  { name: "Кіото", category: "roli", price: 249, weight: "220 г", pieces: "8 шт", description: "Лосось, огірок, кунжут" },
  { name: "Осака", category: "roli", price: 239, weight: "220 г", pieces: "8 шт", description: "Тунець, огірок, васабі майонез" },
  { name: "Сакура", category: "roli", price: 229, weight: "210 г", pieces: "6 шт", description: "Лосось, вершковий сир" },
  { name: "Унагі рол", category: "roli", price: 319, weight: "270 г", pieces: "8 шт", description: "Вугор, огірок, унагі-соус" },
  { name: "Вегетаріанський", category: "roli", price: 199, weight: "210 г", pieces: "8 шт", description: "Авокадо, огірок, перець, салат" },
  { name: "Спайсі тунець", category: "roli", price: 269, weight: "240 г", pieces: "8 шт", description: "Тунець, спайсі-соус, кунжут" },
  { name: "Спайсі лосось", category: "roli", price: 279, weight: "240 г", pieces: "8 шт", description: "Лосось, спайсі-соус, тобіко" },
  { name: "Спайсі краб", category: "roli", price: 249, weight: "230 г", pieces: "8 шт", description: "Краб, спайсі-соус, огірок" },
  { name: "Темпура з лососем", category: "roli", price: 309, weight: "260 г", pieces: "8 шт", description: "Лосось, сир, кляр темпура" },

  // Сети (16)
  { name: "Філадельфія сет", category: "seti", price: 549, weight: "850 г", pieces: "32 шт", description: "Філадельфія класік, з огірком, з авокадо, з тунцем", popular: true },
  { name: "Драйв сет", category: "seti", price: 499, weight: "750 г", pieces: "28 шт", description: "Каліфорнія, бонзай, спайсі лосось, огірок", popular: true },
  { name: "Сет Лосось", category: "seti", price: 429, weight: "650 г", pieces: "24 шт", description: "Три види ролів з лососем", popular: true },
  { name: "Темпура сет", category: "seti", price: 499, weight: "600 г", pieces: "20 шт", description: "Темпура з лососем, креветкою та куркою", popular: true },
  { name: "Каліфорнія сет", category: "seti", price: 459, weight: "700 г", pieces: "24 шт", description: "Три види каліфорнії", popular: true },
  { name: "Драгон сет", category: "seti", price: 599, weight: "850 г", pieces: "24 шт", description: "Дракон, червоний дракон, зелений дракон" },
  { name: "Гранд сет", category: "seti", price: 899, weight: "1450 г", pieces: "56 шт", description: "Велика комбінація ролів та сашимі" },
  { name: "Майстер сет", category: "seti", price: 749, weight: "1100 г", pieces: "44 шт", description: "Преміум добірка від шефа" },
  { name: "Веган сет", category: "seti", price: 349, weight: "550 г", pieces: "24 шт", description: "Овочеві роли з авокадо та огірком" },
  { name: "Спайсі сет", category: "seti", price: 519, weight: "700 г", pieces: "24 шт", description: "Спайсі лосось, тунець, краб" },
  { name: "Запечений сет", category: "seti", price: 569, weight: "780 г", pieces: "24 шт", description: "Чотири види запечених ролів" },
  { name: "Сімейний сет", category: "seti", price: 1099, weight: "1700 г", pieces: "64 шт", description: "Найбільша добірка для компанії" },
  { name: "Сет Токіо", category: "seti", price: 459, weight: "680 г", pieces: "24 шт", description: "Токіо, Кіото, Осака" },
  { name: "Бізнес сет", category: "seti", price: 379, weight: "500 г", pieces: "16 шт", description: "Швидкий обід в офіс" },
  { name: "Романтичний сет", category: "seti", price: 489, weight: "650 г", pieces: "20 шт", description: "Делікатна добірка для двох" },
  { name: "Сет Бонзай", category: "seti", price: 409, weight: "620 г", pieces: "24 шт", description: "Куряча класика з овочами" },

  // Гункані (10)
  { name: "Гункан з лососем", category: "gunkani", price: 79, weight: "40 г", pieces: "1 шт", description: "Лосось, рис, норі" },
  { name: "Гункан з тунцем", category: "gunkani", price: 89, weight: "40 г", pieces: "1 шт", description: "Тунець, рис, норі" },
  { name: "Гункан з ікрою тобіко", category: "gunkani", price: 99, weight: "40 г", pieces: "1 шт", description: "Літаюча риба" },
  { name: "Гункан з ікрою масаго", category: "gunkani", price: 99, weight: "40 г", pieces: "1 шт", description: "Оранжева ікра мойви" },
  { name: "Гункан з вугрем", category: "gunkani", price: 109, weight: "40 г", pieces: "1 шт", description: "Вугор, унагі-соус" },
  { name: "Гункан з креветкою", category: "gunkani", price: 89, weight: "40 г", pieces: "1 шт", description: "Креветка тигрова" },
  { name: "Гункан спайсі лосось", category: "gunkani", price: 89, weight: "40 г", pieces: "1 шт", description: "Лосось у спайсі-соусі" },
  { name: "Гункан спайсі тунець", category: "gunkani", price: 95, weight: "40 г", pieces: "1 шт", description: "Тунець у спайсі-соусі" },
  { name: "Гункан з крабом", category: "gunkani", price: 79, weight: "40 г", pieces: "1 шт", description: "Краб з майонезом" },
  { name: "Гункан з авокадо", category: "gunkani", price: 59, weight: "40 г", pieces: "1 шт", description: "Авокадо, кунжут" },

  // Запечені роли (12)
  { name: "Запечений Філадельфія", category: "zapecheni", price: 309, weight: "270 г", pieces: "8 шт", description: "Лосось, сир, шапка з сиру" },
  { name: "Запечений з вугрем", category: "zapecheni", price: 339, weight: "280 г", pieces: "8 шт", description: "Вугор, сир, унагі-соус" },
  { name: "Запечений з лососем", category: "zapecheni", price: 299, weight: "260 г", pieces: "8 шт", description: "Лосось, сир, тобіко" },
  { name: "Запечений з тунцем", category: "zapecheni", price: 309, weight: "260 г", pieces: "8 шт", description: "Тунець, сир, кунжут" },
  { name: "Запечений з куркою", category: "zapecheni", price: 259, weight: "250 г", pieces: "8 шт", description: "Курка терияки, сир" },
  { name: "Запечений з креветкою", category: "zapecheni", price: 319, weight: "270 г", pieces: "8 шт", description: "Креветка, сир, тобіко" },
  { name: "Запечений з крабом", category: "zapecheni", price: 279, weight: "260 г", pieces: "8 шт", description: "Краб, сир, спайсі-соус" },
  { name: "Запечений мікс", category: "zapecheni", price: 329, weight: "280 г", pieces: "8 шт", description: "Лосось, тунець, креветка" },
  { name: "Запечений вегі", category: "zapecheni", price: 229, weight: "240 г", pieces: "8 шт", description: "Авокадо, сир, перець" },
  { name: "Запечений Спайсі", category: "zapecheni", price: 289, weight: "260 г", pieces: "8 шт", description: "Спайсі лосось, сир" },
  { name: "Запечений Манго", category: "zapecheni", price: 309, weight: "260 г", pieces: "8 шт", description: "Лосось, манго, сир" },
  { name: "Запечений Дракон", category: "zapecheni", price: 349, weight: "290 г", pieces: "8 шт", description: "Вугор, авокадо, сир, унагі" },

  // Супи (8)
  { name: "Місо суп класичний", category: "supy", price: 99, weight: "300 мл", description: "Тофу, водорості вакаме, цибуля" },
  { name: "Місо суп з лососем", category: "supy", price: 149, weight: "350 мл", description: "Лосось, тофу, водорості" },
  { name: "Місо суп з креветкою", category: "supy", price: 159, weight: "350 мл", description: "Креветка, тофу, водорості" },
  { name: "Том ям з куркою", category: "supy", price: 179, weight: "400 мл", description: "Гострий тайський суп з куркою" },
  { name: "Том ям з морепродуктами", category: "supy", price: 219, weight: "400 мл", description: "Креветки, кальмари, мідії" },
  { name: "Удон з куркою", category: "supy", price: 169, weight: "400 мл", description: "Локшина удон з куркою" },
  { name: "Удон з морепродуктами", category: "supy", price: 199, weight: "400 мл", description: "Локшина з морепродуктами" },
  { name: "Сирний крем-суп", category: "supy", price: 139, weight: "300 мл", description: "Ніжний вершковий смак" },

  // Напої (12)
  { name: "Coca-Cola", category: "napoyi", price: 39, weight: "0.5 л", description: "Класична Кока-Кола" },
  { name: "Coca-Cola Zero", category: "napoyi", price: 39, weight: "0.5 л", description: "Без цукру" },
  { name: "Sprite", category: "napoyi", price: 39, weight: "0.5 л", description: "Цитрусовий смак" },
  { name: "Fanta", category: "napoyi", price: 39, weight: "0.5 л", description: "Апельсиновий смак" },
  { name: "Bonaqua негазована", category: "napoyi", price: 29, weight: "0.5 л", description: "Чиста вода" },
  { name: "Bonaqua газована", category: "napoyi", price: 29, weight: "0.5 л", description: "З газом" },
  { name: "Сік апельсиновий", category: "napoyi", price: 49, weight: "0.3 л", description: "Sandora, 100%" },
  { name: "Сік яблучний", category: "napoyi", price: 49, weight: "0.3 л", description: "Sandora, 100%" },
  { name: "Сік томатний", category: "napoyi", price: 49, weight: "0.3 л", description: "Sandora, 100%" },
  { name: "Зелений чай", category: "napoyi", price: 59, weight: "0.4 л", description: "У чайнику, 2 особи" },
  { name: "Чорний чай", category: "napoyi", price: 59, weight: "0.4 л", description: "У чайнику, 2 особи" },
  { name: "Лимонад домашній", category: "napoyi", price: 79, weight: "0.5 л", description: "Лимон, м'ята, мед" },
];

export const products: Product[] = raw.map((p, i) => ({
  ...p,
  id: `${p.category}-${i + 1}`,
  image: p.image ?? (p.category === "roli" && rollImages[p.name] ? rollImages[p.name] : p.category === "seti" && setImages[p.name] ? setImages[p.name] : categoryImage[p.category]),
}));

export const popularProducts = products.filter((p) => p.popular);

export function getCategory(slug: CategorySlug) {
  return categories.find((c) => c.slug === slug);
}

export function formatPrice(uah: number) {
  return `${uah} ₴`;
}
