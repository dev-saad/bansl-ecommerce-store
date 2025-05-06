import { ProductType } from "@/types/product";
import { randomUUID } from "crypto";

export async function GET() {
 const topProducts: ProductType[] = [
  {
   id: randomUUID(),
   name: "Wooden Chair",
   description:
    "A beautifully crafted wooden chair that adds elegance to your room.",
   images: ["/images/product1.jpg", "/images/product2.jpg"],
  },
  {
   id: randomUUID(),
   name: "Modern Sofa",
   description:
    "A comfortable and stylish modern sofa perfect for any living room.",
   images: ["/images/product3.jpg"],
  },
  {
   id: randomUUID(),
   name: "Glass Coffee Table",
   description: "A sleek glass coffee table that complements any modern decor.",
   images: ["/images/product4.jpg", "/images/product5.jpg"],
  },
  {
   id: randomUUID(),
   name: "Bookshelf",
   description:
    "A spacious bookshelf to organize your books and decorative items.",
   images: ["/images/product6.jpg", "/images/product7.jpg"],
  },
  {
   id: randomUUID(),
   name: "Dining Table Set",
   description:
    "A complete dining table set with chairs, perfect for family meals.",
   images: ["/images/product8.jpg"],
  },
  {
   id: randomUUID(),
   name: "Bed Frame",
   description:
    "A sturdy and elegant bed frame to ensure a good night's sleep.",
   images: ["/images/product9.jpg", "/images/product10.jpg"],
  },
  {
   id: randomUUID(),
   name: "Office Desk",
   description:
    "A modern office desk with ample space and storage for your work essentials.",
   images: ["/images/product11.jpg"],
  },
  {
   id: randomUUID(),
   name: "Recliner Chair",
   description:
    "A cozy recliner chair designed for ultimate comfort and relaxation.",
   images: ["/images/product12.jpg"],
  },
 ];
 return new Response(JSON.stringify(topProducts), {
  status: 200,
  headers: { "Content-Type": "application/json" },
 });
}
