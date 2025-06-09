"use server";

import { productLink } from "@/lib/config";
import { ProductType } from "@/types/product";
import { notFound } from "next/navigation";

export async function getTopProducts(): Promise<ProductType[]> {
 try {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}?featured`, {
   cache: "no-store",
  });

  if (!response.ok) {
   throw new Error("Failed to fetch top products");
  }

  const data = await response.json();
  const products = await data.data;
  return products;
 } catch (error) {
  console.error("Error fetching top products:", error);
  return [];
 }
}

export async function getPopularProducts(): Promise<ProductType[]> {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_URL}?max_stock=1000&limit=4&offset=1`,
   {
    cache: "force-cache", // Ensures fresh data on every request
   }
  );

  if (!response.ok) {
   throw new Error("Failed to fetch top products");
  }

  const data = await response.json();
  const products = await data.data;
  return products;
 } catch (error) {
  console.error("Error fetching popular products:", error);
  return [];
 }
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
 try {
  const response = await fetch(
   `${
    process.env.NEXT_PUBLIC_BASE_URL
   }?limit=${numberOfProducts}&sort=${sort}&name=${search}&offset=${
    (Number(page) - 1) * 12
   }${category && `&category=${category}`}`,
   { cache: "force-cache" }
  );

  if (!response.ok) {
   throw new Error("Failed to fetch products by category");
  }

  const data = await response.json();
  const products = await data.data;
  const total = await data.count;
  return { products: products, total: total };
 } catch (error) {
  console.error("Error fetching products by category:", error);
  return {
   products: [],
   total: 0,
  };
 }
};

export const getProductById = async (id: string) => {
 try {
  const response = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/${id}`, {
   next: { revalidate: 60 * 60 * 24 },
  });

  if (!response.ok) {
   throw new Error("Error fetching the product:");
  }

  const data = await response.json();
  const productDetails = await data.data;
  return productDetails;
 } catch (error) {
  console.error("Error fetching the product:", error);
  notFound();
 }
};

export async function getProductDropDownItems() {
 const { products } = await getProducts({ numberOfProducts: 5 });
 return products.map(({ name, sku }) => ({
  name,
  link: productLink(name, sku),
 }));
}
