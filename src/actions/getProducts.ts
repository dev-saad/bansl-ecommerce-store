"use server";

import { productLink } from "@/lib/config";
import { sampleProducts } from "@/lib/sampleProducts";
import { ProductType } from "@/types/product";
import { notFound } from "next/navigation";

async function getCatalog(): Promise<ProductType[]> {
 const url = process.env.NEXT_PUBLIC_BASE_URL;
 if (!url) return sampleProducts;
 try {
  const response = await fetch(`${url}?limit=100`, {
   next: { revalidate: 3600 },
   signal: AbortSignal.timeout(5000),
  });
  if (!response.ok) throw new Error("Failed to fetch products");
  const { data } = await response.json();
  return data?.length ? data : sampleProducts;
 } catch (error) {
  console.error("Error fetching products:", error);
  return sampleProducts;
 }
}

export async function getTopProducts(): Promise<ProductType[]> {
 return (await getCatalog()).filter((product) => product.featured).slice(0, 8);
}

export async function getPopularProducts(): Promise<ProductType[]> {
 return (await getCatalog()).slice(1, 5);
}

export const getProducts = async ({
 category = "",
 search = "",
 sort = "name_asc",
 page = "1",
 numberOfProducts = 12,
}: {
 category?: string;
 search?: string;
 sort?: string;
 page?: string;
 numberOfProducts?: number;
}): Promise<{ products: ProductType[]; total: number }> => {
 const matches = (await getCatalog()).filter(
  (product) =>
   (!category || product.category === category) &&
   (!search || product.name.toLowerCase().includes(search.toLowerCase()))
 );
 matches.sort((a, b) => {
  if (sort === "price_asc") return a.price - b.price;
  if (sort === "price_desc") return b.price - a.price;
  if (sort === "newest") return b.created_at.localeCompare(a.created_at);
  if (sort === "oldest") return a.created_at.localeCompare(b.created_at);
  return a.name.localeCompare(b.name);
 });
 const offset = (Number(page) - 1) * 12;
 return {
  products: matches.slice(offset, offset + numberOfProducts),
  total: matches.length,
 };
};

export const getProductById = async (id: string) => {
 const product = (await getCatalog()).find(
  (item) => item.sku === id || item.id === id
 );
 if (!product) notFound();
 return product;
};

export async function getProductDropDownItems() {
 const { products } = await getProducts({ numberOfProducts: 5 });
 return products.map(({ name, sku }) => ({
  name,
  link: productLink(name, sku),
 }));
}
