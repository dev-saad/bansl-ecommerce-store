"use server";

import { FinalProductsType, ProductType } from "@/types/product";
import { notFound } from "next/navigation";

export async function getTopProducts(): Promise<ProductType[]> {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_URL}/api/topProducts`,
   {
    cache: "force-cache", // Ensures fresh data on every request
   }
  );

  if (!response.ok) {
   throw new Error("Failed to fetch top products");
  }

  const data: ProductType[] = await response.json();
  return data;
 } catch (error) {
  console.error("Error fetching top products:", error);
  return [];
 }
}

export async function getPopularProducts(): Promise<ProductType[]> {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_URL}/api/popularProducts`,
   {
    cache: "force-cache", // Ensures fresh data on every request
   }
  );

  if (!response.ok) {
   throw new Error("Failed to fetch top products");
  }

  const data: ProductType[] = await response.json();
  return data;
 } catch (error) {
  console.error("Error fetching popular products:", error);
  return [];
 }
}

export async function getProducts(
 category: string = "all",
 search: string = "",
 sort: string = "a-z",
 page: string = "1"
): Promise<FinalProductsType> {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_URL}/api/products?category=${category}&search=${search}&sort=${sort}&page=${page}`,
   { next: { revalidate: 60 * 60 * 24 } }
  );

  if (!response.ok) {
   throw new Error("Failed to fetch products by category");
  }

  // Assuming the API returns { products: ProductType[], totalProducts: number }
  const data = await response.json();
  return await data;
 } catch (error) {
  console.error("Error fetching products by category:", error);
  return {
   products: [],
   totalProducts: 0,
   filteredProducts: [],
   categories: [],
   names: [],
   endIndex: 0,
   productPerPage: 0,
   startIndex: 0,
   totalPages: 0,
  };
 }
}

export const getProductById = async (id: string) => {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_URL}/api/products/${id}`,
   { next: { revalidate: 60 * 60 * 24 } }
  );

  if (!response.ok) {
   throw new Error("Error fetching the product:");
  }

  const data = await response.json();
  return data;
 } catch (error) {
  console.error("Error fetching the product:", error);
  notFound();
 }
};
