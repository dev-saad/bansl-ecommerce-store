import { products } from "@/data/products";
import { ProductType } from "@/types/product";

export async function GET() {
 const topProducts: ProductType[] = products.slice(4, 12);

 return new Response(JSON.stringify(topProducts), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
