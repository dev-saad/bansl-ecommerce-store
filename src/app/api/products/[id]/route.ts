import { products } from "@/data/products";

export async function GET(request: Request) {
 const url = new URL(request.url);
 // Get the last segment of the pathname as the id
 const id = url.pathname.split("/").pop();

 const product = products.find((p) => p.id === id);

 if (!product) {
  return new Response(JSON.stringify({ error: "Product not found" }), {
   status: 404,
   headers: { "Content-Type": "application/json" },
  });
 }

 return new Response(JSON.stringify(product), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
