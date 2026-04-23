import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { categories as localCategories, popularProducts as localPopular, products as localProducts, type Category, type Product } from "@/data/products";

type WooCategory = {
  id: number;
  slug: string;
  name: string;
  image?: { src?: string | null } | null;
};

type WooProduct = {
  id: number;
  name: string;
  categories?: Array<{ slug: string }>;
  images?: Array<{ src?: string | null }>;
  prices?: {
    price?: string;
    currency_minor_unit?: number;
  };
  short_description?: string;
  description?: string;
  featured?: boolean;
  weight?: string;
  attributes?: Array<{ name: string; options?: string[] }>;
};

function cleanBaseUrl(url: string) {
  return url.trim().replace(/\/+$/, "");
}

function stripHtml(html?: string) {
  if (!html) return "";
  return html.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function getAttributeValue(attributes: WooProduct["attributes"], names: string[]) {
  if (!attributes?.length) return "";
  const attr = attributes.find((a) => names.some((n) => a.name.toLowerCase().includes(n.toLowerCase())));
  return attr?.options?.[0] ?? "";
}

function mapWooProduct(p: WooProduct): Product {
  const minor = p.prices?.currency_minor_unit ?? 2;
  const rawPrice = p.prices?.price ? Number(p.prices.price) : 0;
  const price = Number.isFinite(rawPrice) ? Math.round(rawPrice / 10 ** minor) : 0;
  const weightFromAttr = getAttributeValue(p.attributes, ["вага", "weight"]);
  const pieces = getAttributeValue(p.attributes, ["шт", "pieces", "кількість"]);
  const description = stripHtml(p.short_description) || stripHtml(p.description) || "Смачно та свіжо";

  return {
    id: String(p.id),
    name: p.name,
    category: p.categories?.[0]?.slug ?? "other",
    price,
    weight: p.weight || weightFromAttr || "—",
    pieces: pieces || undefined,
    image: p.images?.[0]?.src || "",
    description,
    popular: Boolean(p.featured),
  };
}

async function fetchWooCatalog() {
  const base = cleanBaseUrl(import.meta.env.VITE_WOO_BASE_URL ?? "");
  if (!base) throw new Error("VITE_WOO_BASE_URL is not configured");

  const [categoriesRes, productsRes] = await Promise.all([
    fetch(`${base}/wp-json/wc/store/v1/products/categories?per_page=100`),
    fetch(`${base}/wp-json/wc/store/v1/products?per_page=100`),
  ]);

  if (!categoriesRes.ok || !productsRes.ok) {
    throw new Error("WooCommerce API request failed");
  }

  const wooCategories = (await categoriesRes.json()) as WooCategory[];
  const wooProducts = (await productsRes.json()) as WooProduct[];

  const categories: Category[] = wooCategories.map((c) => ({
    slug: c.slug,
    name: c.name,
    image: c.image?.src || localCategories.find((lc) => lc.slug === c.slug)?.image || "",
  }));

  const products = wooProducts.map(mapWooProduct);
  const popularProducts = products.filter((p) => p.popular);

  return { categories, products, popularProducts };
}

export function useCatalog() {
  const query = useQuery({
    queryKey: ["catalog", "woo"],
    queryFn: fetchWooCatalog,
    retry: 1,
    staleTime: 60_000,
  });

  return useMemo(() => {
    const usingWoo = Boolean(query.data);
    return {
      categories: query.data?.categories?.length ? query.data.categories : localCategories,
      products: query.data?.products?.length ? query.data.products : localProducts,
      popularProducts: query.data?.popularProducts?.length ? query.data.popularProducts : localPopular,
      isLoading: query.isLoading,
      isUsingWoo: usingWoo,
    };
  }, [query.data, query.isLoading]);
}
