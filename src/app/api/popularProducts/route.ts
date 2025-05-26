import { products } from "@/data/products";
import { ProductType } from "@/types/product";

export async function GET() {
 /*
  * Expanded product descriptions to be more detailed and 10 lines each.
  */
 const popularProducts: ProductType[] = products.slice(0, 4);
 return new Response(JSON.stringify(popularProducts), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
