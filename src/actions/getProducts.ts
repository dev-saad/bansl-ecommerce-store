import { ProductType } from "@/types/product";

export async function getTopProducts(): Promise<ProductType[]> {
 try {
  const response = await fetch(
   `${process.env.NEXT_PUBLIC_BASE_URL}/api/topProducts`,
   {
    cache: "no-store", // Ensures fresh data on every request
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
