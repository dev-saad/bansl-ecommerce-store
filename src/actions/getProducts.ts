import { FinalProductsType, ProductType } from "@/types/product";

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
   `${process.env.NEXT_PUBLIC_BASE_URL}/api/products?category=${category}&search=${search}&sort=${sort}&page=${page}`
  );

  if (!response.ok) {
   throw new Error("Failed to fetch products by category");
  }

  // Assuming the API returns { products: ProductType[], totalProducts: number }
  const data = await response.json();
  return data;
 } catch (error) {
  console.error("Error fetching products by category:", error);
  return {
   products: [],
   totalProducts: 0,
   filteredProducts: [],
   categories: [],
   names: [],
  };
 }
}
